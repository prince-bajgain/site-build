import axios, { AxiosInstance } from "axios";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import { setupAxiosInterceptors } from "@/services/axios-interceptor";
import { getResolvedBackendOrigin } from "@/lib/backend-url";
import API_ENDPOINTS from "@/services/api.config";
import {
  getAccessToken,
  getRefreshToken,
  setAccessToken,
  setRefreshToken,
  clearTokens,
} from "@/services/token-storage";

const apiClient: AxiosInstance = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(async (config) => {
  const requestUrl = String(config.url || "");

  const isFormDataRequest = typeof FormData !== "undefined" && config.data instanceof FormData;

  if (isFormDataRequest && config.headers) {
    if (config.headers instanceof Headers) {
      config.headers.delete("Content-Type");
    } else if (typeof (config.headers as { delete?: (name: string) => void }).delete === "function") {
      (config.headers as { delete: (name: string) => void }).delete("Content-Type");
    } else {
      delete (config.headers as Record<string, unknown>)["Content-Type"];
      delete (config.headers as Record<string, unknown>)["content-type"];
    }
  }

  if (
    requestUrl === API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION ||
    requestUrl.endsWith("/api/v1/customer/client/get-current-organization/")
  ) {
    config.baseURL = BACKEND_URL;
    return config;
  }

  config.baseURL = await getResolvedBackendOrigin();
  return config;
});

setupAxiosInterceptors(apiClient);

export { getAccessToken, getRefreshToken, setAccessToken, setRefreshToken, clearTokens };
export default apiClient;
