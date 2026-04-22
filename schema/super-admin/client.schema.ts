import { z } from "zod";

// Template Schema
export const TemplateSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  content: z.string(),
  image: z.string().nullable(),
  is_active: z.boolean(),
  slug: z.string().nullable(),
  version: z.string().nullable(),
});

export type Template = z.infer<typeof TemplateSchema>;

// Client Schema //
export const ClientSchema = z.object({
  id: z.number(),
  template: TemplateSchema,
  schema_name: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  is_active: z.boolean(),
  expire_date: z.string(),
  has_complete_info: z.boolean(),
  logo: z.string().nullable(),
  frontend_domain: z.string(),
  user: z.number(),
});

export type Client = z.infer<typeof ClientSchema>;

// Client User Schema //
export const ClientUserSchema = z.object({
  id: z.number(),
  last_login: z.string().nullable(),
  is_active: z.boolean(),
  date_joined: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  username: z.string(),
  full_name: z.string(),
  phone: z.string(),
  address: z.string(),
  email: z.string().email(),
  user_type: z.string(),
  client: z.number(),
});

export type ClientUser = z.infer<typeof ClientUserSchema>;

// Domain Schema //
export const DomainSchema = z.object({
  id: z.number(),
  domain: z.string(),
  is_primary: z.boolean(),
  tenant: z.number(),
});

export type Domain = z.infer<typeof DomainSchema>;

// Response Schema //
export const ClientResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.object({
    client: ClientSchema,
    user: ClientUserSchema,
    domain: DomainSchema,
    template: TemplateSchema,
  }),
});

export type ClientResponse = z.infer<typeof ClientResponseSchema>;

// REQUEST SCHEMAS //
export const ClientCreateSchema = ClientSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
  template: true, 
});

export type ClientCreatePayload = z.infer<typeof ClientCreateSchema>;