import { z } from "zod";

export const FacilitiesPageSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  description: z.string(),
  image: z.string(),
  is_visible: z.boolean(),
});

export const FacilitiesPageListSchema = z.array(FacilitiesPageSchema);

export type FacilitiesPage = z.infer<typeof FacilitiesPageSchema>;