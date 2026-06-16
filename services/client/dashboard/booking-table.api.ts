import apiClient from "@/services/axios-api-client";
import { ClientDashboardBookingListSchema } from "@/schema/client/dashboard/booking-table.schema";
import API_ENDPOINTS from "@/services/api.config";

const normalizePaginatedListPayload = (raw: unknown) => {
	if (raw && typeof raw === "object") {
		const payload = raw as Record<string, unknown>;

		if (payload.data && typeof payload.data === "object") {
			return payload.data;
		}

		if (Array.isArray(payload.results)) {
			return payload;
		}
	}

	return raw;
};

export const getBookingTableData = async (
  params?: Record<string, string>
) => {
  const response = await apiClient.get(
    API_ENDPOINTS.BOOKING.BOOKINGS,
    {
      params,
    }
  )

  const payload = normalizePaginatedListPayload(response.data)

  return ClientDashboardBookingListSchema.parse(payload).results
}
