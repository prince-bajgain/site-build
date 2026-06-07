import { API_ENDPOINTS } from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

export type ExtendStayPayload = {
	new_check_out_date: string;
};

export type ExtendStayResponse = {
	status: string;
	message: string;
	data: unknown;
};

export const extendBookingStay = async (bookingId: string, payload: ExtendStayPayload) => {
	const response = await apiClient.post(
		`${API_ENDPOINTS.BOOKING.BOOKINGS}${bookingId}/extend-stay/`,
		payload,
	);
	return response.data as ExtendStayResponse;
};