import { combinedSlug } from "@/lib/utils"

export type ConvexUserRaw = {
    _creationTime: number
    _id: string
    email: string
    emailVerificationTime?: number
    image?: string
    name?: string
}

export type profile = {
    id: string
    createdAtMs: number
    email: string
    emailVerified?: number
    image?: string
    name?: string
}

export const normalizeProfile = (
    raw: ConvexUserRaw | null
): profile | null => {
    if (!raw) return null

    const extractNameFromEmail = (email: string): string => {
        const username = email.split('@')[0]
        return username
            .split(/[._-]/)
            .map((s) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase())
            .join(' ')
    }

    const name = combinedSlug(raw.name!) || extractNameFromEmail(raw.email)

    return {
        id: raw._id,
        createdAtMs: raw._creationTime,
        email: raw.email,
        emailVerified: raw.emailVerificationTime,
        image: raw.image,
        name
    }
}