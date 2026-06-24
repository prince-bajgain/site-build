import { ReservationListSchema } from "@/schema/client/reservation/reservation.schema";
import API_ENDPOINTS from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

type ReservationFilters = {
    room?: number;
    search?: string;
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
    full_name: string,
    phone: string,
    email: string,
}

export type checkInReservationWithBookingPayload = {
	booking: number,
	room: number,
	check_in: string,
	check_out: string,
	guests: number | string,
	total_amount: number,
	paid_amount: number,
	discount: number,
}

export const getReservations = async (
    filters?: ReservationFilters
) => {
    const response = await apiClient.get(
        API_ENDPOINTS.RESERVATION.BASE,
        {
            params: filters,
        }
    );

    const result = ReservationListSchema.safeParse(response.data.data.data);

    if (!result.success) {
        console.log(result.error.format());
        console.log(result.error.issues);
        throw result.error;
    }

    return result.data;
};

export const checkInReservation = async (payload: checkInReservationPayload) => {
	console.log("Payload:",payload);
	
	const response = await apiClient.post(`${API_ENDPOINTS.RESERVATION.BASE}`,payload)
	return response.data;
}

export const createReservationWithBooking = async (payload: checkInReservationWithBookingPayload) => {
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

export const cancelReservation = async (message: string,id: number) => {
	const response = await apiClient.post(`${API_ENDPOINTS.RESERVATION.BASE}${id}/extend-stay`,{message})
	return response.data;
}
