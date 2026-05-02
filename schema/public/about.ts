import { z } from "zod";

//Core_Value
export const CoreValueSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  description: z.string(),
  is_visible: z.boolean(),
});

export const CoreValuesListSchema = z.array(CoreValueSchema);

export type CoreValue = z.infer<typeof CoreValueSchema>;

//Team_Schema
export const TeamSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  position: z.string(),
  image: z.string(),
  is_visible: z.boolean(),
});

export const TeamListSchema = z.array(TeamSchema);

export type Team = z.infer<typeof TeamSchema>;