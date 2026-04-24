import { BookingResponseSchema } from "@/app/(public)/booking/types/type";
import publicApiClient from "@/services/public/public-api-client";

export interface CreateBookingPayload {
	room: number;
	full_name: string;
	email: string;
	phone: string;
	check_in: string;
	check_out: string;
	guests: number;
}

export const createBooking = async (payload: CreateBookingPayload) => {
	const res = await publicApiClient.post("/v1/public/bookings/", payload);

	const parsed = BookingResponseSchema.safeParse(res.data);

	if (!parsed.success) {
		console.error(parsed.error);
		throw new Error("Invalid booking response");
	}

	return parsed.data;
};
