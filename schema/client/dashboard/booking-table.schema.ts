import { z } from "zod";

export const ClientDashboardRoomDetailsSchema = z.object({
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

export const ClientDashboardBookingSchema = z.object({
	id: z.number(),
	room: z.union([ClientDashboardRoomDetailsSchema, z.number()]),
	created_at: z.string(),
	updated_at: z.string(),
	full_name: z.string(),
	email: z.string(),
	phone: z.string(),
	check_in: z.string(),
	check_out: z.string(),
	guests: z.number(),
	total_price: z.string(),
	status: z.enum(["pending", "booked", "confirmed","completed", "checked_in", "checked_out", "canceled", "cancelled"]),
	is_extended: z.boolean().optional().default(false),
	booking_type: z.string().optional().default(""),
	before_extended_check_out: z.string().nullable(),
	special_request: z.string().nullable(),
});

export const ClientDashboardBookingListSchema = z.object({
	count: z.number(),
	next: z.string().nullable(),
	previous: z.string().nullable(),
	results: z.array(ClientDashboardBookingSchema),
});
