import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { FacilitiesPageListSchema, type Facility } from "@/schema/public/facilities";

type FacilitiesResponse = {
  data?: unknown;
};

const parseFacilitiesResponse = (raw: unknown): Facility[] => {
  if (Array.isArray(raw)) {
    return FacilitiesPageListSchema.parse(raw);
  }

  const payload = raw && typeof raw === "object" ? (raw as FacilitiesResponse) : {};
  return FacilitiesPageListSchema.parse(payload.data ?? []);
};

export const getFacilities = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GET_FACILITIES);
  return parseFacilitiesResponse(response.data);
};
