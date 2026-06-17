import { z } from "zod";

export const ClientGraphItemSchema = z.object({
  date: z.string(),
  count: z.number(),
});
export type ClientGraphItem = z.infer<typeof ClientGraphItemSchema>;

export const ClientGraphResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.array(ClientGraphItemSchema),
});
export type ClientGraphResponse = z.infer<typeof ClientGraphResponseSchema>;
