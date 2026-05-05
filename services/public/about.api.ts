import axios from "axios";
import apiClient from "@/services/axios-api-client";
import { CoreValuesListSchema, TeamListSchema } from "@/schema/public/about";
import { normalizeAboutUsResponse, getAboutUsUrl } from "@/services/public/about-us-normalizer";

//About_Us
export const getAboutUs = async (domain?: string) => {
  const url = getAboutUsUrl(domain);
  const res = domain
    ? await axios.get(url, { withCredentials: true })
    : await apiClient.get(url);

  return normalizeAboutUsResponse(res.data);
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