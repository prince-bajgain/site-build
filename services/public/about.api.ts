import apiClient from "@/services/axios-api-client";
import { AboutUsSchema, CoreValuesListSchema, TeamListSchema } from "@/schema/public/about";
import axios from "axios";

const normalizeBaseUrl = (value: string) => {
  const cleanedValue = value.replace(/^\/+|\/+$/g, "");

  if (cleanedValue.startsWith("http://") || cleanedValue.startsWith("https://")) {
    return cleanedValue;
  }

  return `https://${cleanedValue}`;
};

//About_Us
export const getAboutUs = async (domain?: string) => {
  const res = domain
    ? await axios.get(`${normalizeBaseUrl(domain)}/api/v1/public/aboutus/get/`, {
        withCredentials: true,
      })
    : await apiClient.get("/api/v1/public/aboutus/get/");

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