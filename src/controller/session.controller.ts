import { UserStatus } from "@prisma/client";
import { getUserById } from "../service/user.service.js";
import { asyncHandler } from "../utils/async-handler.js";
import { Request, Response } from "express";
import { CreateSessionInput, DeleteSessionInput } from "../schema/session.schema.js";
import { verifyPassword } from "../utils/password.utils.js";
import { createSession, deleteSession, getSessionById, getSessions } from "../service/session.service.js";
import { signJwt } from "../utils/jwt.utils.js";
import { ACCESS_TOKEN_TTL, REFRESH_TOKEN_TTL } from "../constants/auth.constants.js";


export const createSessionHandler = asyncHandler(
    async (req: Request<{}, {}, CreateSessionInput['body']>, res: Response) => {
        
        const user = await getUserById({ email: req.body.email })

        if(!user || user.status !== UserStatus.ACTIVE) return res.status(401).json({ message: 'Invalid email or password' })
        
        const isValidPassword = await verifyPassword(req.body.password, user.passwordHash)

        if(!isValidPassword) return res.status(401).json({ message: 'Invalid email or password'})

        const session = await createSession({
            ...req.body,
            userId: user.id,
            userAgent: req.body.userAgent ?? req.get('user-agent') ?? null
        })

        const accessToken = signJwt(
            {
                userId: user.id,
                sessionId: session.id,
                role: user.role
            },
            { expiresIn: ACCESS_TOKEN_TTL }
        )

        const refreshToken = signJwt(
            {
                userId: user.id,
                sessionId: session.id
            },
            { expiresIn: REFRESH_TOKEN_TTL }
        )

        return res.status(201).json({ accessToken, refreshToken })
    }
)

export const getSessionsHandler = asyncHandler(
    async(req: Request, res: Response) => {
        const userId = res.locals.user?.userId

        if(!userId) return res.status(401).json({ message: 'Unauthorized'})

        const sessions = await getSessions({
            userId,
            valid: true
        })

        return res.status(200).json(sessions)
    }
)

export const deleteSessionsHandler = asyncHandler(
    async(req: Request<DeleteSessionInput['params']>, res: Response) => {
        const userId = res.locals.user?.userId
        const sessionId = req.params.id ?? res.locals.user?.sessionId

        if(!userId || !sessionId) return res.status(401).json({ message: 'Unauthorized' })

        const existingSession = await getSessionById({ id: sessionId })

        if(!existingSession || existingSession.userId !== userId) return res.status(404).json({ message: 'Session not found'})
    

        await deleteSession({ id: sessionId })

        return res.status(200).json({
            accessToken: null,
            refreshToken: null
        })
    }
)
