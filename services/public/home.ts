import { HomePageResponseSchema } from "@/schema/public/home";
import apiClient from "../axios-api-client";

export const getHomePageData = async () => {
  const res = await apiClient.get("/api/v1/public/common/get-all-home-page-data/");
  console.log(res,"res.data");
  
  return HomePageResponseSchema.parse(res.data);
};