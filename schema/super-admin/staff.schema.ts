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
  password: z.string().optional().nullable(),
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

export const StaffResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: StaffSchema,
});

export const StaffListResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.array(StaffSchema),
});

export type StaffResponse = z.infer<typeof StaffResponseSchema>;
export type StaffListResponse = z.infer<typeof StaffListResponseSchema>;