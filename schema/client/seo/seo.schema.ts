import {z} from "zod";

export const SeoSettingsSchema = z.object({
  name: z.string(),
  logo: z.string().nullable(),
  favicon: z.string().nullable(),
  meta_title: z.string(),
  meta_description: z.string(),
  meta_keywords: z.string(),
});

export type SiteSettings = z.infer<typeof SeoSettingsSchema>;