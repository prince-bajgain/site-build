import axios from "axios";
import type { VerifyOtpSchemaType } from "@/schema/auth/verify-otp.schema";
import type { VerifyOtpResponse } from "@/types/auth/verify-otp.types";
import API_ENDPOINTS from "@/services/api.config";

export const verifyOtp = async (
  data: VerifyOtpSchemaType
): Promise<VerifyOtpResponse> => {
  const response = await axios.post(API_ENDPOINTS.AUTH.VERIFY_OTP, data);
  return response.data;
};
