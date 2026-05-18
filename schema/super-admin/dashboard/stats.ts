import { z } from "zod";

const StatItemSchema = z.object({
  today: z.number(),
  yesterday: z.number(),
  change_pct: z.number(),
});

export const DashboardStatsSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: z.object({
    total_users: StatItemSchema,
    active_users: StatItemSchema,
    expired_users: StatItemSchema,
    total_revenue: StatItemSchema,
  }),
});

export type DashboardStats = z.infer<typeof DashboardStatsSchema>;
