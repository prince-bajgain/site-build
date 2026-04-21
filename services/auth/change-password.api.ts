import apiClient from "@/services/axios-api-client";
import type { ChangePasswordSchemaType } from "@/schema/auth/change-password.schema";
import type { ChangePasswordResponse } from "@/types/auth/change-password.types";
import API_ENDPOINTS from "@/services/api.config";

export const changePassword = async (
  data: ChangePasswordSchemaType,
  token?: string
): Promise<ChangePasswordResponse> => {
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const response = await apiClient.post(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, data, {
    headers,
  });

  return response.data;
};
