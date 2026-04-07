import { z } from "zod"

export const templateSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  version: z.string(),
  lastUpdated: z.string(),
  usedBy: z.number(),
  visible: z.boolean(),
  thumbnail: z.string(),
})

export const templatesSchema = z.array(templateSchema)

export type Template = z.infer<typeof templateSchema>