
import { z } from "zod";

export const StaffUserSchema = z.object({
  id: z.number(),
  last_login: z.string().nullable(),
  is_active: z.boolean(),
  date_joined: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  username: z.string(),
  full_name: z.string(),
  phone: z.string().nullable().or(z.string()),
  address: z.string().nullable().or(z.string()),
  email: z.string().email(),
  user_type: z.string(),
  client: z.any().nullable(),
});

export type StaffUser = z.infer<typeof StaffUserSchema>;

export const StaffSchema = z.object({
  id: z.number(),
  user: StaffUserSchema,
  created_at: z.string(),
  updated_at: z.string(),
  role: z.string(),
});

export type Staff = z.infer<typeof StaffSchema>;

export const InviteStaffResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: StaffSchema,
});

export type InviteStaffResponse = z.infer<typeof InviteStaffResponseSchema>;