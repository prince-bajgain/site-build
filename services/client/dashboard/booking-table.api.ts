import apiClient from "@/services/axios-api-client";
import { ClientDashboardBookingListSchema } from "@/schema/client/dashboard/booking-table.schema";

export const getBookingTableData = async () => {
	const response = await apiClient.get("/api/v1/booking/bookings/");
	return ClientDashboardBookingListSchema.parse(response.data).results;
};
