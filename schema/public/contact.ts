import { z } from "zod";

export const ContactInfoSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),

  phone_number1: z.string().nullable(),
  phone_number2: z.string().nullable(),

  email1: z.string().nullable(),
  email2: z.string().nullable(),

  address1: z.string().nullable(),
  address2: z.string().nullable(),

  facebook_link: z.string().nullable(),
  insta_link: z.string().nullable(),
  tiktok_link: z.string().nullable(),
  whatsapp_link: z.string().nullable(),
  imap: z.string().nullable(),
  short_info: z.string().nullable(),
});

export const ContactInfoResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: ContactInfoSchema,
});

export type ContactInfo = z.infer<typeof ContactInfoSchema>;