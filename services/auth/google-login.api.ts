import axios from "axios";
import API_ENDPOINTS from "@/services/api.config";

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

  // If backend wrapped payload under `data` (e.g., { status, message, data: { access_token, ... } })
  const payload = raw?.data ?? raw;

  // If the server returned a plain string like "PRO FEATURE ONLY", surface it as an error
  if (typeof raw === "string") {
    const err: any = new Error(raw);
    err.response = response;
    throw err;
  }

  // Validate payload shape
  if (!payload || typeof payload !== "object" || !payload.access_token || !payload.user_data) {
    const message = raw?.message || "Unexpected response format from login endpoint";
    const err: any = new Error(message);
    err.response = response;
    throw err;
  }

  // Return normalized top-level payload so thunks/consumers get the expected fields
  return {
    access_token: payload.access_token,
    refresh_token: payload.refresh_token,
    user_data: payload.user_data,
    message: raw?.message ?? "Success",
    status: raw?.status ?? "success",
  };
};