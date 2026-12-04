import jwt from 'jsonwebtoken'

export const DEFAULT_SALT_ROUNDS = 10
export const JWT_ALGORITHM: jwt.Algorithm = 'RS256'