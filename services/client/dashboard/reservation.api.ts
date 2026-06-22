import { ReservationListSchema } from "@/schema/client/reservation/reservation.schema";
import API_ENDPOINTS from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

type ReservationFilters = {
    room?: number;
    search?: string;
};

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