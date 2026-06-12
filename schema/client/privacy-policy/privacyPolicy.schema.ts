import {z} from "zod"

export const privacyPolicySchema = z.object({
    id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
    content: z.string(),
})