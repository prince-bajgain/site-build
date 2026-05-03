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
 
// Gallery by Category Response
export const GalleryByCategoryDataSchema = z.object({
  count: z.number(),
  total_pages: z.number().optional(),
  current_page: z.number().optional(),
  next_page: z.string().nullable().optional(),
  previous_page: z.string().nullable().optional(),
  data: z.array(GallerySchema),
});

export const GalleryByCategoryResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: GalleryByCategoryDataSchema,
});

export type GalleryByCategoryResponse = z.infer<typeof GalleryByCategoryResponseSchema>;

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