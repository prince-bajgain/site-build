import apiClient from "@/services/axios-api-client";
import { CoreValuesListSchema, TeamListSchema } from "@/schema/public/about";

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