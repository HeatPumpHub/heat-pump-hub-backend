import { Prisma } from "@prisma/client"
import { CreateSessionInput, DeleteSessionInput } from "../schema/session.schema.js"
import { prisma } from "../utils/prisma.js"
import { signJwt, verifyJwt } from "../utils/jwt.utils.js"
import { ACCESS_TOKEN_TTL } from "../constants/auth.constants.js"


export interface RefreshTokenPayload {
    userId: string
    sessionId: string
}

export async function createSession(
    input: CreateSessionInput['body'] & { userId: string }
) {
    return prisma.session.create({
        data: {
            userId: input.userId,
            userAgent: input.userAgent ?? null
        }   
    })
}

export async function getSessions(where?: Prisma.SessionWhereInput) {
    return prisma.session.findMany({
        where
    })
}

export async function getSessionById(where: Prisma.SessionWhereUniqueInput) {
    return prisma.session.findUnique({
        where
    })
}

export async function deleteSession(where: Prisma.SessionWhereUniqueInput) {
    return prisma.session.update({
        where,
        data:{
            valid: false
        }
    })
}

export async function reIssueAccessToken({
    refreshToken
}: {
    refreshToken: string
}): Promise<string | false> {

    const { decoded } = verifyJwt<RefreshTokenPayload>(refreshToken)

    if(!decoded?.sessionId || !decoded?.userId) return false

    const session = await prisma.session.findUnique({
        where: { id: decoded.sessionId },
        include: { user: true }
    })

    if(!session || !session.valid || session.userId !== decoded.userId) return false

    if(!session.user) return false

    const accessToken = signJwt(
        {
            userId: session.user.id,
            sessionId: session.id,
            role: session.user.role
        },
        { expiresIn: ACCESS_TOKEN_TTL }
    )

    return accessToken
}

