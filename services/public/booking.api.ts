// import { BookingResponseSchema } from "@/schema/public/booking";
// import publicApiClient from "@/services/public/public-api-client";

// export interface CreateBookingPayload {
// 	room: number;
// 	full_name: string;
// 	email: string;
// 	phone: string;
// 	check_in: string;
// 	check_out: string;
// 	guests: number;
// }

// export const createBooking = async (payload: CreateBookingPayload) => {
// 	const res = await publicApiClient.post("/v1/public/bookings/", payload);

// 	const parsed = BookingResponseSchema.safeParse(res.data);

// 	if (!parsed.success) {
// 		console.error(parsed.error);
// 		throw new Error("Invalid booking response");
// 	}

// 	return parsed.data;
// };

import apiClient from "@/services/axios-api-client";
import {
  CreateBookingSchema,
  BookingResponseSchema,
} from "@/schema/public/booking";

export const createBooking = async (payload: any) => {
  const validated = CreateBookingSchema.parse(payload);

  const res = await apiClient.post(
    "/api/v1/public/booking/",
    validated
  );

  return BookingResponseSchema.parse(res.data);
};