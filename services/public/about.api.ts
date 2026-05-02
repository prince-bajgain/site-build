import apiClient from "@/services/axios-api-client";
import { AboutUsSchema, CoreValuesListSchema, TeamListSchema } from "@/schema/public/about";

//About_Us
export const getAboutUs = async () => {
  const res = await apiClient.get("/api/v1/public/aboutus/get/");

  return AboutUsSchema.parse(res.data.data);
};

//Core_Value
export const getCoreValues = async () => {
  const res = await apiClient.get("/api/v1/public/core-values/");

  return CoreValuesListSchema.parse(res.data);
};

// Get teams
export const getTeams = async () => {
    const res = await apiClient.get("/api/v1/public/teams/");

    return TeamListSchema.parse(res.data);
};