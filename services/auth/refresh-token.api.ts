import axios from "axios";
import type { RefreshTokenSchemaType } from "@/schema/auth/refresh-token.schema";
import type { RefreshTokenResponse } from "@/types/auth/refresh-token.types";
import API_ENDPOINTS from "@/services/api.config";

export const refreshAccessToken = async (
  data: RefreshTokenSchemaType
): Promise<RefreshTokenResponse> => {
  const response = await axios.post(API_ENDPOINTS.AUTH.REFRESH_TOKEN, data);
  return response.data;
};
