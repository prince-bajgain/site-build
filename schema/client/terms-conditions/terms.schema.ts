import {z} from "zod";

export const termsSchema = z.object({
    id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
    content: z.string(),
})