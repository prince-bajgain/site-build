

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