import apiClient from "@/services/axios-api-client";
import { HeaderResponseSchema } from "@/schema/public/Header";

export const getHeader = async () => {
  const res = await apiClient.get("/api/v1/public/header/");

  return HeaderResponseSchema.parse(res.data);
};