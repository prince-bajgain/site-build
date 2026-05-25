import apiClient from "@/services/axios-api-client";
import { DashboardKpiResponseSchema } from "@/schema/client/dashboard/dashboard-kpi.schema";

export const getDashboardKpiData = async () => {
	const response = await apiClient.get("/api/v1/booking/dashboard/");
	return DashboardKpiResponseSchema.parse(response.data);
};
