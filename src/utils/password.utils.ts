import bcrypt from 'bcrypt'
import { DEFAULT_SALT_ROUNDS } from '../constants/auth.constants.js';
import { AppError } from '../errors/app.error.js';

export async function hashPassword(
    plainPassword: string,
    saltRounds: number = DEFAULT_SALT_ROUNDS
): Promise<string> {
    if(!plainPassword) throw new AppError('Password must not be empty', 400)

    return bcrypt.hash(plainPassword, saltRounds)
}

export async function verifyPassword(
    plainPassword: string,
    passwordHash: string
): Promise<boolean> {
    if(!plainPassword || !passwordHash) return false

    return bcrypt.compare(plainPassword, passwordHash)
}