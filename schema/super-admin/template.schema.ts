import { z } from "zod"

export const templateSchema = z.object({
  id: z.coerce.number(),
  name: z.string(),
  content: z.string().optional().nullable(),
  image: z.string().optional().nullable(),
  is_active: z.boolean().optional().nullable(),
  unique_identifier:z.string().optional().nullable(),
  slug: z.string(),
  version: z.string().optional().nullable(),
  used_by: z.number().optional().default(0),
  created_at: z.string(),
  updated_at: z.string().optional().nullable(),
})

export const templatesSchema = z.array(templateSchema)

export type Template = z.infer<typeof templateSchema>