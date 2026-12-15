export const clientTypeEnum = {
    INDIVIDUAL: 'INDIVIDUAL',
    COMPANY: 'COMPANY'
} as const

export type ClientTypeType = keyof typeof clientTypeEnum

export const preferredContactEnum = {
    PHONE: 'PHONE',
    EMAIL: 'EMAIL'
} as const

export type PreferredContactType = keyof typeof preferredContactEnum