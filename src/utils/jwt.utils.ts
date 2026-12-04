import jwt, { JwtPayload, SignOptions } from "jsonwebtoken"
import { AppError } from "../errors/app.error.js"
import { JWT_ALGORITHM } from "../constants/auth.constants.js"

function getNormalizedKey(envName: 'JWT_PRIVATE_KEY' | 'JWT_PUBLIC_KEY'): string {
    const rawKey = process.env[envName]

    if(!rawKey) throw new AppError(`Missing required environment variable: ${envName}`, 500)
    
    return rawKey.replace(/\\n/g, '\n')
}

export interface VerifiedJwtResult<TPayload extends JwtPayload = JwtPayload> {
    valid: boolean
    expired: boolean
    decoded: TPayload | null
}

export function signJwt(
    payload: Record<string, unknown>,
    options?: Omit<SignOptions, 'algorithm'>
): string {
    const privateKey = getNormalizedKey('JWT_PRIVATE_KEY')

    return jwt.sign(payload, privateKey, {
        ...options,
        algorithm: JWT_ALGORITHM
    })
}

export function verifyJwt<TPayload extends JwtPayload = JwtPayload>(
    token: string
): VerifiedJwtResult<TPayload> {
    try{
        const publicKey = getNormalizedKey('JWT_PUBLIC_KEY')
        const decoded = jwt.verify(token, publicKey, {
            algorithms: [JWT_ALGORITHM]
        }) as TPayload

        return {
            valid: true,
            expired: false,
            decoded
        }
    } catch (error: unknown){
        const isExpired = error instanceof jwt.TokenExpiredError

        return {
            valid: false,
            expired: isExpired,
            decoded: null
        }
    }
}

