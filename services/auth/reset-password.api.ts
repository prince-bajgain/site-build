import axiosWithAuth from "@/services/axios-with-auth";
import type { ResetPasswordResponse } from "@/types/auth/reset-password.types";
import API_ENDPOINTS from "@/services/api.config";
import { ResetPasswordPayloadType } from "@/schema/auth/reset-password.schema";

export const resetPassword = async (
  data: ResetPasswordPayloadType,
  email: string,
  otp: string
): Promise<ResetPasswordResponse> => {
  const url = `${API_ENDPOINTS.AUTH.RESET_PASSWORD}?otp=${encodeURIComponent(
    otp
  )}&email=${encodeURIComponent(email)}`;

  const response = await axiosWithAuth.post(url, data);
  return response.data;
};
