import { z } from "zod"

export const planSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  features: z.array(z.string()),
  yearlyPrice: z.number(),
  clients: z.number(),
  visibleOnSite: z.boolean().nullable().optional(),
})

export type Plan = z.infer<typeof planSchema>