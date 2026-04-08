import { z } from "zod"

export const staffSchema = z.object({
  id: z.string(),
  userName: z.string().optional(),
  email: z.string().email(),
  role: z.enum(["Owner", "Manager", "Developer", "Support Technician"]),
  permissions: z.boolean(),
})

export type StaffMember = z.infer<typeof staffSchema>