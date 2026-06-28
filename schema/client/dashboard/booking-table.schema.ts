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

export const RoomTypeSchema = z.object({
	id: z.number(),
	created_at: z.string(),
	updated_at: z.string(),
	name: z.string(),
	slug: z.string(),
	starting_price: z.number(),
	image: z.string(),
	room_counts: z.number(),
})

export const ClientDashboardBookingSchema = z.object({
	id: z.number(),
	created_at: z.string(),
	updated_at: z.string(),
	full_name: z.string(),
	email: z.string(),
	phone: z.string(),
	check_in: z.string(),
	check_out: z.string(),
	guests: z.number(),
	room_type: RoomTypeSchema.nullable(),
	status: z.enum(["pending", "booked", "confirmed","completed", "checked_in", "checked_out", "canceled", "cancelled"]),
});

export const ClientDashboardBookingListSchema = z.object({
	count: z.number(),
	next: z.string().nullable(),
	previous: z.string().nullable(),
	results: z.array(ClientDashboardBookingSchema),
});
