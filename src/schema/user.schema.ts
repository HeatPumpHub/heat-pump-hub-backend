import { Role, UserStatus } from "@prisma/client";
import z, { any, object, record, string, enum as zodEnum } from "zod";
import { clientTypeEnum, preferredContactEnum } from "../constants/user.constants.js";

export const clientSchema = object({
    clientType: zodEnum(clientTypeEnum, {
        message: 'Client type is required'
    }),
    region: string({
        message: 'Region is required'
    }),
    preferredContact: zodEnum(preferredContactEnum, {
        message: 'Preferred contact type is required'
    })
})

const payload = {
    body: object({
        email: string({
            message: 'Email is required'
        }),
        phoneNumber: string({
            message: 'Phone number is required'
        }),
        firstName: string({
            message: 'First name is required'
        }),
        lastName: string({
            message: 'Last name is required'
        }),
        role: z.enum(Object.values(Role) as [string, ...string[]], {
            message: 'Role is required'
        }),
        roleSpecificCharacteristics: record(string(), any(), {
            message: 'Role specific characteristics are required'
        }),
        status: z.enum(Object.values(UserStatus) as [string, ...string[]]).optional()
    }),
}

const params = {
    params: object({
        id: string({
            message: 'ID is required'
        })
    })
}

export const createUserSchema = object({
    body: payload.body.extend({
        password: string({
            message: 'Password is required'
        }).min(8, 'Password must be at least 8 characters long'),
        passwordConfirmation: string({
            message: 'Password confirmation is required'
        })
    }).refine((data) => data.password === data.passwordConfirmation, {
        message: 'Passwords do not match',
        path: ['passwordConfirmation']
    })
})

export const updateUserSchema = object({
    body: object(payload),
    ...params
})

export const getUserSchema = object({
    ...params
})

export const deleteUserSchema = object({
    ...params
})

export type CreateUserInput = z.infer<typeof createUserSchema>
export type UpdateUserInput = z.infer<typeof updateUserSchema>
export type GetUserInput = z.infer<typeof getUserSchema>
export type DeleteUserInput = z.infer<typeof deleteUserSchema>