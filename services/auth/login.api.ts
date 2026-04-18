import axios from "axios";
import type { LoginFormValues } from "@/schema/auth/login.schema";
import type { LoginResponse } from "@/types/auth/login/login.types";
import API_ENDPOINTS from "@/services/api.config";
import { normalizeAuthResponse } from "@/services/auth/auth-response-normalizer";

export const loginApi = async (data: LoginFormValues): Promise<LoginResponse> => {
  const response = await axios.post(API_ENDPOINTS.AUTH.LOGIN, data);
  return normalizeAuthResponse(response.data);
};
