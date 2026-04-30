
import apiClient from "@/services/axios-api-client";
import { FacilitiesSchema } from "@/schema/public/facilities";

export const getFacilities = async () => {
  const res = await apiClient.get(
    "/api/v1/public/facilities/"
  );

  return FacilitiesSchema.parse(res.data);
};