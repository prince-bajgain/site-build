import { z } from "zod";

export const GallerySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  images: z.string(), 
  description: z.string(),
  category: z.number(),
});

export type Gallery = z.infer<typeof GallerySchema>;

export const GalleryResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.array(GallerySchema),
});

export type GalleryResponse = z.infer<typeof GalleryResponseSchema>;