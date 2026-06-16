import { z } from "zod";

export const RevenueGraphItemSchema = z.object({
  date: z.string(),
  total_revenue: z.number(),
});

export const RevenueGraphResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.array(RevenueGraphItemSchema),
});

export type RevenueGraphItem = z.infer<typeof RevenueGraphItemSchema>;
export type RevenueGraphResponse = z.infer<typeof RevenueGraphResponseSchema>;