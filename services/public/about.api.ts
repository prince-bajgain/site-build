import apiClient from "@/services/axios-api-client";
import { TeamListSchema } from "@/schema/public/about";

// Get teams
export const getTeams = async () => {
    const res = await apiClient.get("/api/v1/public/teams/");

    return TeamListSchema.parse(res.data);
};