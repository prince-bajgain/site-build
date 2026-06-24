import apiClient from "@/services/axios-api-client";
import { ClientDashboardBookingListSchema } from "@/schema/client/dashboard/booking-table.schema";
import API_ENDPOINTS from "@/services/api.config";
import { ZodError } from "zod";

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
    { params }
  );

  const payload = normalizePaginatedListPayload(response.data);

  try {
    const parsed = ClientDashboardBookingListSchema.parse(payload);
    return parsed.results;
  } catch (error) {
    if (error instanceof ZodError) {
      console.error("❌ Zod validation failed:");
      console.error("Issues:", error.issues);
      console.error("Formatted:", error.format());
    } else {
      console.error("❌ Unknown error during parsing:", error);
    }

    console.error("🔎 Payload that failed:", payload);

    throw error; // important for React Query
  }
};