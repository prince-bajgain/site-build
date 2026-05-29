import apiClient from "@/services/axios-api-client";
import { ClientDashboardBookingListSchema } from "@/schema/client/dashboard/booking-table.schema";
import API_ENDPOINTS from "@/services/api.config";

export const getBookingTableData = async () => {
	const response = await apiClient.get(`${API_ENDPOINTS.BOOKING.BOOKINGS}`);
	return ClientDashboardBookingListSchema.parse(response.data).results;
};
