import { z } from "zod";

//Gallery Schema
export const GallerySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  image: z.string(), 
  category: z.number(),
});

export const resultschema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(GallerySchema),
});

export type Gallery = z.infer<typeof GallerySchema>;

export const GalleryResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: resultschema,
});

export type GalleryResponse = z.infer<typeof GalleryResponseSchema>;

//GalleryCategorySchema
export const GalleryCategorySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});

export const GalleryCategoryListSchema = z.array(
  GalleryCategorySchema
);

export type GalleryCategory = z.infer<typeof GalleryCategorySchema>;