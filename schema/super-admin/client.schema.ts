import { z } from "zod"

//Template Schema
export const TemplateSchema = z.object({
  id: z.number(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),

  name: z.string(),
  content: z.string().optional(),

  image: z.string().nullable(),
  is_active: z.boolean(),

  slug: z.string().nullable(),
  version: z.string().nullable(),
})

export type Template = z.infer<typeof TemplateSchema>

// Client Schema
export const ClientSchema = z.object({
  id: z.number(),

 template: TemplateSchema.nullable().optional(),

  frontend_domain: z.string().optional(),

  phone_number: z.string(),
  location: z.string(),
  address: z.string(),

  email: z.string().optional(),

  amount: z.number().optional(),

  full_name: z.string(),
  name: z.string(),

  purchaseDate: z.string().optional(),
  expiryDate: z.string().optional(),

  expire_date: z.string().nullable().optional(),

  created_at: z.string(),
  updated_at: z.string(),

  is_active: z.boolean(),

  has_complete_info: z.boolean().optional(),

  logo: z.string().nullable(),
  user: z.number().optional(),
})

export type Client = z.infer<typeof ClientSchema>

//client list item schema (for table display)
export const ClientListItemSchema = z.object({
  id: z.number(),
  full_name: z.string(),
  phone: z.string(),
  email: z.string(),
  location: z.string(),
  address: z.string(),
  frontend_domain: z.string(),

  name: z.string(),
  plan: z.string(),
  template: TemplateSchema.nullable().optional(),

  purchaseDate: z.string().optional(),
  expiryDate: z.string().optional(),
  expire_date: z.string().nullable().optional(),

  amount: z.number().optional(),
  status: z.enum(["active", "inactive"]),
  is_active: z.boolean(),
})

export type ClientListItem = z.infer<typeof ClientListItemSchema>

//client user schema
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
})

export type ClientUser = z.infer<typeof ClientUserSchema>

//domain schema
export const DomainSchema = z.object({
  id: z.number(),
  domain: z.string().optional(),
  is_primary: z.boolean().optional(),
  tenant: z.number().optional(),
})

export type Domain = z.infer<typeof DomainSchema>

//Pagination Schema
export const PaginationSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
})

export type Pagination = z.infer<typeof PaginationSchema>

//Detail Data Schema (for single client response)
export const ClientDetailDataSchema = z.object({
  client: ClientSchema.optional(),
  user: ClientUserSchema.optional(),
  domain: DomainSchema.optional(),
  template: TemplateSchema.optional(),
})

export type ClientDetailData = z.infer<typeof ClientDetailDataSchema>

//detail response schema (for single client response)
export const ClientResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: ClientDetailDataSchema,
})

export type ClientResponse = z.infer<typeof ClientResponseSchema>

//client list response schema (for list clients response)
export const ClientsListResponseSchema = z.object({
  status: z.string(),
  message: z.string(),

  data: z.object({
    count: z.number(),
    total_pages: z.number(),
    current_page: z.number(),

    next_page: z.any().nullable(),
    previous_page: z.any().nullable(),

    results: z.array(ClientDetailDataSchema),
  }),
})

export type ClientsListResponse = z.infer<typeof ClientsListResponseSchema>

//create client payload schema
export const ClientCreateSchema = z.object({
  full_name: z.string(),
  name: z.string(),

  phone_number: z.string(),
  email: z.string().optional(),

  address: z.string(),
  location: z.string(),

  amount: z.number().optional(),

  frontend_domain: z.string().optional(),

  template: z.number(),

  expiryDate: z.string().optional(),
  is_active: z.boolean().optional(),
})

export type ClientCreatePayload = z.infer<typeof ClientCreateSchema>

//update client payload (for edit client form)
export const UpdateCustomerSchema = z.object({
  logo: z.any().nullable().optional(),

  full_name: z.string().optional(),
  name: z.string().optional(),

  amount: z.string().optional(),

  email: z.string().optional(),
  phone_number: z.string().optional(),

  password: z.string().optional(),

  address: z.string().optional(),
  location: z.string().optional(),

  expire_date: z.string().optional(),

  is_active: z.boolean().optional(),

  template: z.number().optional(),
})

export type UpdateCustomerPayload = z.infer<typeof UpdateCustomerSchema>