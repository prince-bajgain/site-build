import { z } from "zod";

export const FacilityItemSchema = z.object({
  name: z.string(),
  price: z.string(),
});

export type FacilityItem = z.infer<typeof FacilityItemSchema>;


export const FacilityCategorySchema = z.object({
  category: z.string(),
  items: z.array(FacilityItemSchema),
});

export type FacilityCategory = z.infer<typeof FacilityCategorySchema>;


export const FacilitiesDataSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),

  hero_title: z.string(),
  hero_subtitle: z.string().nullable(),
  hero_image: z.string().nullable(),

  facilities_list: z.array(FacilityCategorySchema),
});

export type FacilitiesData = z.infer<typeof FacilitiesDataSchema>;


export const FacilitiesResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: FacilitiesDataSchema,
});

export type FacilitiesResponse = z.infer<typeof FacilitiesResponseSchema>;