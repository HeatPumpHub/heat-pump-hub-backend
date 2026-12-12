import { User } from "@prisma/client";


export type UserResponse = Omit<User, 'passwordHash'>

export function toUserResponse(user: User): UserResponse {
    const {passwordHash, ...safeUser } = user
    return safeUser
}