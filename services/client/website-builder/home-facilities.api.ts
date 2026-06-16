
import { homeFacilitiesSchema } from "@/schema/client/website-builder/home-facilities-schema";
import API_ENDPOINTS from "@/services/api.config"
import apiClient from "@/services/axios-api-client"

export const getHomeFacilities = async ()=> {
   const res = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.HOME_FACILITIES_BASE}`);
   const parsedData = homeFacilitiesSchema.parse(res.data);
   return parsedData;
}