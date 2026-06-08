import { API_ENDPOINTS } from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

export type CheckOutResponse = {
	status: string;
	message: string;
	data: unknown;
};

export const checkOutBooking = async (bookingId: string) => {
	const response = await apiClient.post(`${API_ENDPOINTS.BOOKING.BOOKINGS}${bookingId}/check-out/`);
	return response.data as CheckOutResponse;
};

export type UpdateBookingPayload = {
	room: number;
	full_name: string;
	email: string;
	phone: string;
	check_in: string;
	check_out: string;
	guests: string | number;
};

export const getConfirmedBookings = async () => {
  const response = await apiClient.get(API_ENDPOINTS.BOOKING.BOOKINGS, {
    params: {
      status: "confirmed",
    },
  });
  return response.data.results || response.data;
};


export const updateBooking = async (bookingId: string, payload: UpdateBookingPayload) => {
	const response = await apiClient.patch(`${API_ENDPOINTS.BOOKING.BASE}${bookingId}/`, payload);
	return response.data;
};