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

export type checkInReservationPayload = {
	booking: null,
	room: number,
	check_in: string,
	check_out: string,
	guests: number | string,
	total_amount: number,
	paid_amount: number,
	discount: number,
}

export const checkInWalkBooking = async (payload: CheckInPayload) => {
	const response = await apiClient.post(`${API_ENDPOINTS.BOOKING.BOOKINGS}`, payload);
	return response.data;
};

export const checkInReservation = async (payload: checkInReservationPayload) => {
	const response = await apiClient.post(`${API_ENDPOINTS.RESERVATION.BASE}`,payload)
	return response.data;
}

export const checkOutReservation = async (id: number) => {
	const response = await apiClient.post(`${API_ENDPOINTS.RESERVATION.BASE}${id}/checkout`)
	return response.data;
}

export const extendReservation = async (extended_date: string,id: number) => {
	const response = await apiClient.post(`${API_ENDPOINTS.RESERVATION.BASE}${id}/extend-stay`,{extended_date})
	return response.data;
}

export const cancelReservation = async (extended_date: string,id: number) => {
	const response = await apiClient.post(`${API_ENDPOINTS.RESERVATION.BASE}${id}/extend-stay`,{extended_date})
	return response.data;
}

export const checkInReservedBooking = async (payload: CheckInPayload, bookingId: string) => {
	const response = await apiClient.post(`${API_ENDPOINTS.BOOKING.BOOKINGS}${bookingId}/confirm-booking/`, payload);
	return response.data;
};

export const getPendingBookings = async () => {
  const response = await apiClient.get(API_ENDPOINTS.BOOKING.BOOKINGS, {
    params: {
      status: "pending",
    },
  });
  return response.data.results || response.data;
};
