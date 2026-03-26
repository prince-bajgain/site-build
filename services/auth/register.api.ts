import axios from "axios";
import type { RegisterPayloadType } from "@/schema/auth/register.schema";
import type { RegisterResponse } from "@/types/auth/register/register.types";
import API_ENDPOINTS from "@/services/api.config";

export const registerApi = async (
  data: RegisterPayloadType
): Promise<RegisterResponse> => {
  const response = await axios.post(API_ENDPOINTS.AUTH.REGISTER, data);
  return response.data;
};
