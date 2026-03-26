import axios from "axios";
import type { ForgotSchemaType } from "@/schema/auth/forgot.schema";
import type { ForgotPasswordResponse } from "@/types/auth/forgot.types";
import { API_ENDPOINTS } from "@/services/api.config";

export const issuePasswordResetLink = async (
  data: ForgotSchemaType
): Promise<ForgotPasswordResponse> => {
  const response = await axios.post(API_ENDPOINTS.AUTH.ISSUE_PASSWORD_RESET, data);
  return response.data;
};
