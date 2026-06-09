import apiClient from "@/services/axios-api-client";
import { FacilitiesPageListSchema } from "@/schema/public/facilities";

export const getFacilitiesPage = async () => {
  const res = await apiClient.get("/api/v1/public/facilities-page/");

  return FacilitiesPageListSchema.parse(res.data);
};
