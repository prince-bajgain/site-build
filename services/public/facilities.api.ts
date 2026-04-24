import apiClient from "../axios-api-client";
import { FacilitiesResponseSchema } from "@/schema/public/facilities";


// get facilities
export const getFacilities = async () => {
  const res = await apiClient.get("/api/v1/public/facilities/");

  return FacilitiesResponseSchema.parse(res.data);
};

// get facility by id
export const getFacility = async (id: number) => {
  const res = await apiClient.get(`/api/v1/public/facilities/${id}`);

  return FacilitiesResponseSchema.parse(res.data);
};