import { RevenueGraphResponseSchema } from "@/schema/super-admin/dashboard/reveune_graph";
import apiClient from "@/services/axios-api-client";

export const getRevenueGraph = async (type: "week" | "month" | "year") => {
  const res = await apiClient.get(`/api/v1/template/dashboard/revenue-graph/`, {
    params: { type },
  });

  return RevenueGraphResponseSchema.parse(res.data);
};