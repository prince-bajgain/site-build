import { z } from "zod";

// User
export const MyProfileUserSchema = z.object({
  id: z.number(),
  last_login: z.string().nullable(),
  is_active: z.boolean(),
  date_joined: z.string(),
  created_at: z.string(),
  updated_at: z.string(),

  username: z.string(),
  full_name: z.string(),
  phone: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  email: z.string(),

  user_type: z.string(),
  client: z.number().nullable(),
});

export type MyProfileUser = z.infer<typeof MyProfileUserSchema>;


// Client
export const MyProfileClientSchema = z.object({
  id: z.number(),
  schema_name: z.string(),

  created_at: z.string(),
  updated_at: z.string(),

  name: z.string(),
  is_active: z.boolean(),

  expire_date: z.string(),
  has_complete_info: z.boolean(),

  logo: z.string().nullable(),
  frontend_domain: z.string().nullable(),

  user: z.number(),
});

export type MyProfileClient = z.infer<typeof MyProfileClientSchema>;


// Domain
export const MyProfileDomainSchema = z.object({
  id: z.number(),
  domain: z.string(),
  is_primary: z.boolean(),
  tenant: z.number(),
});

export type MyProfileDomain = z.infer<typeof MyProfileDomainSchema>;


// Main Response
export const MyProfileResponseSchema = z.object({
  status: z.string(),
  message: z.string(),

  data: z.object({
    user: MyProfileUserSchema,
    client: MyProfileClientSchema.partial().optional(),
    domain: MyProfileDomainSchema.partial().optional(),
  }),
});

export type MyProfileResponse = z.infer<typeof MyProfileResponseSchema>;