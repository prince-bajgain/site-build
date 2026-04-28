import { z } from "zod";

export const DashboardStatsSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.object({
    total_users: z.number(),
    active_users: z.number(),
    expired_users: z.number(),
    total_revenue: z.number(),
  }),
});

export type DashboardStats = z.infer<typeof DashboardStatsSchema>;