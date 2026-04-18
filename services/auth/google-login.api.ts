import axios from "axios";
import API_ENDPOINTS from "@/services/api.config";
import { normalizeAuthResponse } from "@/services/auth/auth-response-normalizer";

/**
 * Normalize the Google login endpoint response into the shape we expect:
 * { access_token, refresh_token, user_data, message?, status? }
 * The API sometimes returns { status, message, data: { access_token, ... } }
 */
export const googleLoginApi = async (token: string) => {
  const response = await axios.post(API_ENDPOINTS.AUTH.GOOGLE_LOGIN, {
    token_id: token,
  });

  const raw = response.data;

  // If the server returned a plain string like "PRO FEATURE ONLY", surface it as an error
  if (typeof raw === "string") {
    const err: any = new Error(raw);
    err.response = response;
    throw err;
  }

  return normalizeAuthResponse(raw);
};