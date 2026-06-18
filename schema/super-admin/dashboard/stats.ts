import { z } from "zod";

export const StatItemSchema = z.object({
  total: z.number(),
  today: z.number(),
  yesterday: z.number(),
  change_pct: z.number(),
});

export type StatItem = z.infer<typeof StatItemSchema>;

export const DashboardStatsDataSchema = z.object({
  total_users: StatItemSchema,
  active_users: StatItemSchema,
  expired_users: StatItemSchema,
  total_revenue: StatItemSchema,
});
export type DashboardStatsData = z.infer<typeof DashboardStatsDataSchema>;

export const DashboardStatsResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: DashboardStatsDataSchema,
});

export type DashboardStatsResponse = z.infer<typeof DashboardStatsResponseSchema>;