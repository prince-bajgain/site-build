import { API_ENDPOINTS } from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

export const cancelBooking = async (bookingId: string) => {
	const response = await apiClient.post(`${API_ENDPOINTS.BOOKING.BOOKINGS}${bookingId}/cancel-booking/`);
	return response.data;
};
