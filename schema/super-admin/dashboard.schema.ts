import { z } from "zod"

export const StatSchema = z.object({
  label: z.string(),
  value: z.union([z.string(), z.number()]),
  change: z.string(),
  icon: z.any().optional(),
  iconBg: z.string().optional(),
  iconColor: z.string().optional(),
})

export const ChartDataSchema = z.object({
  month: z.string(),
  value: z.number(),
})

export const DashboardSchema = z.object({
  stats: z.array(StatSchema),
  newClientsData: z.array(ChartDataSchema),
  revenueTrendData: z.array(ChartDataSchema),
})