import { z } from "zod";

// Template Schema
export const TemplateSchema = z.object({
  id: z.number(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
  full_name: z.string(),
  purchaseDate: z.string(),
  expiryDate: z.string(),
  amount: z.string(),
  name: z.string(),
  content: z.string().optional(),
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
  frontend_domain: z.string(),
  phone_number: z.string(),
  location: z.string(),
  address: z.string(),
  email: z.string().optional(),
  amount: z.number().optional(),
  planning: z.string().optional(),
  full_name: z.string(),
  purchaseDate: z.string(),
  expiryDate: z.string().optional(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  is_active: z.boolean(),
  expire_date: z.string().nullable().optional(),
  has_complete_info: z.boolean().optional(),
  logo: z.string().nullable(),
  user: z.number().optional(),
});

export type Client = z.infer<typeof ClientSchema>;

export const ClientPaginationSchema = z.object({
  count: z.number(),
  total_pages: z.number(),
  current_page: z.number(),
  next_page: z.string().nullable(),
  previous_page: z.string().nullable(),
  data: z.array(ClientSchema),
});

export type ClientPagination = z.infer<
  typeof ClientPaginationSchema
>;

// Client User Schema //
export const ClientUserSchema = z.object({
  id: z.number(),
  last_login: z.string().nullable(),
  is_active: z.boolean().optional(),
  date_joined: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  username: z.string(),
  full_name: z.string(),
  phone_number: z.string(),
  amount: z.string().optional().nullable(),
  location: z.string(),
  address: z.string(),
  email: z.string().optional(),
  user_type: z.string().optional(),
  client: z.number().optional(),
});

export type ClientUser = z.infer<typeof ClientUserSchema>;

// Domain Schema //
export const DomainSchema = z.object({
  id: z.number(),
  domain: z.string().optional(),
  is_primary: z.boolean().optional(),
  tenant: z.number().optional(),
});

export type Domain = z.infer<typeof DomainSchema>;

// Response Schema //
export const ClientResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.any(),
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

export const UpdateCustomerSchema = z.object({
  logo: z.instanceof(File).optional(),
  amount: z.number().optional(),
  full_name: z.string().optional(),
  name: z.string().optional(),
  schema_name: z.string().optional(),
  email: z.string().optional(),
  phone_number: z.string().optional(),
  password: z.string().optional(),
  address: z.string().optional(),
  location: z.string().optional(),
  expire_date: z.string().optional(),
  is_active: z.boolean().optional(),
  template: z.number().optional(),
  planning: z.string().optional(),
  frontend_domain: z.string().optional(),
});

export type UpdateCustomerPayload = z.infer<typeof UpdateCustomerSchema>;
