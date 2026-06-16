import { ClientGraphResponseSchema } from "@/schema/super-admin/dashboard/client_graph";
import apiClient from "@/services/axios-api-client";

export const getClientGraph = async (type: "week" | "month" | "year") => {
  const res = await apiClient.get(`/api/v1/template/dashboard/client-graph/`, {
    params: { type },
  });

  return ClientGraphResponseSchema.parse(res.data);
};