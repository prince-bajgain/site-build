import { z } from "zod";

export const DashboardKpiMetricSchema = z.object({
	value: z.union([z.number(), z.string()]),
	trend: z.string(),
	trend_text: z.string(),
});

export const RoomSchema = z.object({
	id: z.number(),
	created_at: z.string(),
	updated_at: z.string(),
	name: z.string(),
	slug: z.string(),
	price: z.number(),
	main_image: z.string().nullable(),
	capacity: z.number(),
	room_number: z.string(),
	is_booked: z.boolean(),
	room_type: z.number(),
	floor: z.number(),
	facilities: z.array(z.number()),
});

export const RoomBookingApiDataSchema = z.object({
	id: z.number(),
	room: RoomSchema,
	created_at: z.string(),
	updated_at: z.string(),
	full_name: z.string(),
	email: z.string(),
	phone: z.string(),
	check_in: z.string(),
	check_out: z.string(),
	guests: z.number(),
	total_price: z.string(),
	status: z.enum(["pending", "booked", "checked_in", "checked_out", "confirmed", "canceled", "cancelled", "completed"]),
	is_extended: z.boolean(),
	booking_type: z.string(),
	before_extended_check_out: z.string().nullable(),
	special_request: z.string().nullable(),
});

export const DashboardKpiDataSchema = z.object({
	revenue: DashboardKpiMetricSchema,
	total_bookings: DashboardKpiMetricSchema,
	total_guests_checked_in: DashboardKpiMetricSchema,
	total_page_views: DashboardKpiMetricSchema,
	room_bookings: z.array(RoomBookingApiDataSchema),
});

export const DashboardKpiResponseSchema = z.object({
	status: z.string(),
	message: z.string(),
	data: DashboardKpiDataSchema,
});
