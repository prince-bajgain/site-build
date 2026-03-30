import axios from "axios";
import type { RegisterFormValues } from "@/schema/auth/register.schema";
import type { RegisterResponse } from "@/types/auth/register/register.types";
import API_ENDPOINTS from "@/services/api.config";

export const registerApi = async (
  data: RegisterFormValues
): Promise<RegisterResponse> => {
  const response = await axios.post(API_ENDPOINTS.AUTH.REGISTER, data);
  return response.data;
};
