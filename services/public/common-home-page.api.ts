import apiClient from "../axios-api-client";
export type { CommonHomePageData } from "@/schema/public/common-home-page-data";
import { CommonHomePageDataSchema } from "@/schema/public/common-home-page-data";

export const getCommonHomePageData = async () => {
  const res = await apiClient.get(
    "/api/v1/public/common/get-all-home-page-data/",
  );
  return CommonHomePageDataSchema.parse(res.data?.data ?? res.data);
};
