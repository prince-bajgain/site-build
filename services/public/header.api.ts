import publicApiClient from "@/services/public/public-api-client";
import { HeaderResponseSchema } from "@/schema/public/Header";

export const getHeader = async () => {
  const res = await publicApiClient.get("/v1/public/header/");

  return HeaderResponseSchema.parse(res.data);
};