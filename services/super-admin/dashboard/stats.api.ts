import apiClient from "@/services/axios-api-client";
import { DashboardStatsSchema } from "@/schema/super-admin/dashboard/stats";

export const getDashboardStats = async () => {
  const res = await apiClient.get("/api/v1/template/dashboard/stats/");

  return DashboardStatsSchema.parse(res.data);
};
n