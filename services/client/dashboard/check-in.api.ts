import { API_ENDPOINTS } from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

export type CheckInPayload = {
	room: number;
	full_name: string;
	email: string;
	phone: string;
	check_in: string;
	check_out: string;
	guests: string | number;
};

export const checkInBooking = async (payload: CheckInPayload, bookingId: string) => {
	const response = await apiClient.post(`${API_ENDPOINTS.BOOKING.BOOKINGS}${bookingId}/confirm-booking/`, payload);
	return response.data;
};
