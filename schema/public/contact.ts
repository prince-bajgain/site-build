import { z } from "zod";

// Contact info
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

export const ContactMessageSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});
export type ContactMessage = z.infer<typeof ContactMessageSchema>;

export const CreateContactMessageSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
   phone_number: z
    .string()
    .regex(/^\+?[1-9]\d{6,14}$/, "Invalid phone number"),
});

export type CreateContactMessage = z.infer<typeof CreateContactMessageSchema>;