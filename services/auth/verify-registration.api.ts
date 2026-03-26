import axios from "axios";
import API_ENDPOINTS from "@/services/api.config";
import type { VerifyRegistrationResponse } from "@/types/auth/verify-registration.types";

export const verifyRegistrationToken = async (
  token: string
): Promise<VerifyRegistrationResponse> => {
  const response = await axios.post(API_ENDPOINTS.AUTH.VERIFY_REGISTRATION_TOKEN, {
    token,
  });
  return response.data;
};
