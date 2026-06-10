import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";

export type DashboardStatsResponse = {
  booked_rooms: number;
  available_rooms: number;
  total_rooms: number;
  total_visits: number;
  total_bookings: number;
  total_revenue: number;
  menu_items: number;
  facilities_items: number;
};

export const getDashboardStats = async (): Promise<DashboardStatsResponse> => {
  const response = await apiClient.get(API_ENDPOINTS.ANALYTICS.DASHBOARD_STATS);
  return response.data?.data ?? response.data;
};
