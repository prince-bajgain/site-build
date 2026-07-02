import { z } from "zod";

// Gallery Item
export const GallerySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string().nullable(),
  image: z.string(),
  category: z.number(),
});

export type Gallery = z.infer<typeof GallerySchema>;

// Pagination Schema
export const PaginationSchema = z.object({
  count: z.number(),
  total_pages: z.number().optional(),
  current_page: z.number().optional(),
  next_page: z.string().nullable().optional(),
  previous_page: z.string().nullable().optional(),
  results: z.array(GallerySchema),
});

// GET ALL GALLERIES
export const GalleryResponseSchema = z.object({
  status: z.string().optional(),
  message: z.string().optional(),
  data: PaginationSchema.optional(),
  count: z.number().optional(),
  total_pages: z.number().optional(),
  current_page: z.number().optional(),
  next_page: z.string().nullable().optional(),
  previous_page: z.string().nullable().optional(),
  results: z.array(GallerySchema).optional(),
});

export type GalleryResponse = z.infer<typeof GalleryResponseSchema>;

// Gallery By Category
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

export type GalleryByCategoryResponse = z.infer<
  typeof GalleryByCategoryResponseSchema
>;

// Categories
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

export type GalleryCategory = z.infer<
  typeof GalleryCategorySchema
>;