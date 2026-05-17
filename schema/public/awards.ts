import { z } from "zod";

export const AwardSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string().nullable().optional(),
  is_visible: z.boolean(),
});

export const AwardsListSchema = z.array(AwardSchema);

export type AwardApiItem = z.infer<typeof AwardSchema>;