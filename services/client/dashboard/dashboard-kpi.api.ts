import apiClient from "@/services/axios-api-client";
import { DashboardKpiResponseSchema } from "@/schema/client/dashboard/dashboard-kpi.schema";
import API_ENDPOINTS from "@/services/api.config";

export const getDashboardKpiData = async () => {
	const response = await apiClient.get(`${API_ENDPOINTS.BOOKING.DASHBOARD_KPI}`);
	console.log("Response data:",response.data);
	
	return DashboardKpiResponseSchema.parse(response.data);
};
