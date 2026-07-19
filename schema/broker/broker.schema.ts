import { z } from "zod";

/* =========================
   Request Payload
========================= */

export const CreateBrokerPayloadSchema = z.object({
  full_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string(),
  address: z.string(),
  password: z.string().min(8),
});

export type CreateBrokerPayload = z.infer<
  typeof CreateBrokerPayloadSchema
>;

/* =========================
   Broker
========================= */

export const BrokerSchema = z.object({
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

  user_type: z.literal("broker"),

  client: z.number(),
});

export type Broker = z.infer<typeof BrokerSchema>;

/* =========================
   Create Response
========================= */

export const CreateBrokerResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: BrokerSchema,
});

export type CreateBrokerResponse = z.infer<
  typeof CreateBrokerResponseSchema
>;

/* =========================
   Broker List Response
========================= */

export const BrokerListResponseSchema = z.object({
  status: z.string(),
  data: z.object({
    count: z.number(),
    total_pages: z.number(),
    current_page: z.number(),
    next_page: z.number().nullable(),
    previous_page: z.number().nullable(),
    data: z.array(BrokerSchema),
  }),
});

export type BrokerListResponse = z.infer<
  typeof BrokerListResponseSchema
>;

export type BrokerList = BrokerListResponse["data"]["data"];