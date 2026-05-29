import { API_ENDPOINTS } from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

export type CheckOutResponse = {
	status: string;
	message: string;
	data: unknown;
};

export const checkOutBooking = async (bookingId: string) => {
	const response = await apiClient.post(`${API_ENDPOINTS.BOOKING.BOOKINGS}${bookingId}/checkout/`);;

	return response.data as CheckOutResponse;
};