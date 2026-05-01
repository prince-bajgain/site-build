import { z } from "zod";

export const facilitiesSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  description: z.string(),
  image: z.string(),
  is_visible: z.boolean(),
  imageOnRight: z.boolean().optional(),
});

export const FacilitiesPageListSchema = z.array(facilitiesSchema);

export type Facility = z.infer<typeof facilitiesSchema>;