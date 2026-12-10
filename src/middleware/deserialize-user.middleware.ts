import { Request, Response, NextFunction } from "express";
import { verifyJwt } from "../utils/jwt.utils.js";
import { reIssueAccessToken } from "../service/session.service.js";

function extractBearerToken(authHeader: string | undefined): string | undefined {
    if(!authHeader) return undefined

    const match = authHeader.match(/^Bearer\s+(.+)$/i)
    return match?.[1].trim() || undefined
}

export async function deserializeUser(
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> {

    const accessToken = extractBearerToken(req.headers.authorization)

    const refreshHeader = req.headers['x-refresh'];
    const refreshToken = typeof refreshHeader === 'string' ? refreshHeader : undefined

    if(!accessToken) return next()

    const { decoded, expired } = verifyJwt(accessToken)

    if(decoded) {
        res.locals.user = decoded
        return next()
    }

    if(expired && refreshToken) {
        const newAccessToken = await reIssueAccessToken({ refreshToken })

        if(newAccessToken){
            res.setHeader('x-access-token', newAccessToken)

            const refreshed = verifyJwt(newAccessToken)
            if(refreshed.decoded) res.locals.user = refreshed.decoded
        }
    }
    return next()
}