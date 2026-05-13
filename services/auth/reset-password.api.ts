import API_ENDPOINTS from "@/services/api.config";
import apiClient from "@/services/axios-api-client";
import type { ResetPasswordResponse } from "@/types/auth/reset-password.types";
import { ResetPasswordPayloadType } from "@/schema/auth/reset-password.schema";

export const resetPassword = async (
  data: ResetPasswordPayloadType,
  token: string,
): Promise<ResetPasswordResponse> => {
  const response = await apiClient.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
    token,
    ...data,
  });
  return response.data;
};
