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
	const response = await apiClient.post(`/api/v1/booking/bookings/${bookingId}/extend-stay/`, payload);

	return response.data as ExtendStayResponse;
};