
import { z } from "zod";

export const HeaderSchema = z.object({
  id: z.number(),
  logo: z.string().optional(),
  site_name: z.string(),
  tagline: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  address: z.string().optional(),
  facebook_url: z.string().optional(),
  instagram_url: z.string().optional(),
  twitter_url: z.string().optional(),
  menu_items: z.array(z.any()),
  created_at: z.string(),
  updated_at: z.string(),
});

export const HeaderResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: HeaderSchema,
});

export type Header = z.infer<typeof HeaderSchema>;