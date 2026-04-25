import { z } from "zod";

export const ClientDashboardRoomDetailsSchema = z.object({
	id: z.number(),
	room_number: z.string(),
	room_type: z.string(),
	price_per_night: z.string(),
});

export const ClientDashboardBookingSchema = z.object({
	id: z.number(),
	room: z.number(),
	room_details: ClientDashboardRoomDetailsSchema,
	full_name: z.string(),
	email: z.string(),
	phone: z.string(),
	check_in: z.string(),
	check_out: z.string(),
	guests: z.number(),
	total_price: z.string(),
	status: z.enum(["pending", "booked", "checked_in", "checked_out", "canceled", "cancelled"]),
	created_at: z.string(),
});

export const ClientDashboardBookingListSchema = z.array(ClientDashboardBookingSchema);
