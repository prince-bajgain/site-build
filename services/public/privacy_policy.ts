import { PrivacyPolicyResponseSchema } from "@/schema/public/privacy_policy";
import apiClient from "../axios-api-client";


export const getPrivacyPolicy = async () => {
  const res = await apiClient.get(
    "/api/v1/public/privacy-policy/get/"
  );

  return PrivacyPolicyResponseSchema.parse(res.data);
};