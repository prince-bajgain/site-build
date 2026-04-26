import apiClient from "@/services/axios-api-client";
import type { ResetPasswordResponse } from "@/types/auth/reset-password.types";
import API_ENDPOINTS from "@/services/api.config";
import { ResetPasswordPayloadType } from "@/schema/auth/reset-password.schema";

export const resetPassword = async (
  data: ResetPasswordPayloadType,
  token: string
): Promise<ResetPasswordResponse> => {
  const url = `${API_ENDPOINTS.AUTH.RESET_PASSWORD}?token=${encodeURIComponent(token)}`;

  const response = await apiClient.post(url, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
