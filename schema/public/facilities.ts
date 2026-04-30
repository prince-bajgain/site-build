import { z } from "zod";

export const FacilitySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  image: z.string(),
  is_visible: z.boolean(),
});

export const FacilitiesSchema = z.array(FacilitySchema);

export type Facility = z.infer<typeof FacilitySchema>;