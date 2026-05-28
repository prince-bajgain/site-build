import apiClient from "@/services/axios-api-client";

export type CheckOutResponse = {
	status: string;
	message: string;
	data: unknown;
};

export const checkOutBooking = async (bookingId: string) => {
	const response = await apiClient.post(`/api/v1/booking/bookings/${bookingId}/check-out/`);

	return response.data as CheckOutResponse;
};