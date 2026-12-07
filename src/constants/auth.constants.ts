import jwt, { SignOptions } from 'jsonwebtoken'

export const DEFAULT_SALT_ROUNDS = 10

export const JWT_ALGORITHM: jwt.Algorithm = 'RS256'

export const JWT_ENV_KEYS = {
    PRIVATE_KEY: 'JWT_PRIVATE_KEY',
    PUBLIC_KEY: 'JWT_PUBLIC_KEY'
}

export type JwtEnvKey = (typeof JWT_ENV_KEYS)[keyof typeof JWT_ENV_KEYS]

export const ACCESS_TOKEN_TTL = process.env.ACCESS_TOKEN_TTL as SignOptions['expiresIn']
export const REFRESH_TOKEN_TTL = process.env.REFRESH_TOKEN_TTL as SignOptions['expiresIn']