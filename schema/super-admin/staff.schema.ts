import { z } from "zod"

export const staffSchema = z.object({
  id: z.string(),
  userName: z.string().optional(),
  email: z.string().email(),
  role: z.string(),
  permissions: z.boolean(),
})

export type StaffMember = z.infer<typeof staffSchema>