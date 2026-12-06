import z, { boolean, object, string } from "zod";


const payload = {
    body: object({
        email: string({
            message: 'Email is required'
        }),
        password: string({
            message: 'Password is required'
        }),
        userAgent: string().optional()
    })
}

const params = {
    params: object({
        id: string({
            message: 'ID is required'
        })
    })
}

export const createSessionSchema = object({
    ...payload
})

export const getSessionSchema = object({
    ...params
})

export const deleteSessionSchema = object({
    ...params
})

export type CreateSessionInput = z.infer<typeof createSessionSchema>
export type GetSessionInput = z.infer<typeof getSessionSchema>
export type DeleteSessionInput = z.infer<typeof deleteSessionSchema>