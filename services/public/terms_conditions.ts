import { TermsAndConditionsResponseSchema } from "@/schema/public/terms_condition";
import apiClient from "../axios-api-client";


export const getTermsAndConditions = async () => {
  const res = await apiClient.get(
    "/api/v1/public/terms-and-conditions/get/"
  );

  return TermsAndConditionsResponseSchema.parse(res.data);
};