import { z } from "zod";

export const DashboardKpiMetricSchema = z.object({
	value: z.union([z.number(), z.string()]),
	trend: z.string(),
	trend_text: z.string(),
});

export const DashboardKpiDataSchema = z.object({
	revenue: DashboardKpiMetricSchema,
	total_bookings: DashboardKpiMetricSchema,
	total_guests_checked_in: DashboardKpiMetricSchema,
	total_page_views: DashboardKpiMetricSchema,
});

export const DashboardKpiResponseSchema = z.object({
	status: z.string(),
	message: z.string(),
	data: DashboardKpiDataSchema,
});
