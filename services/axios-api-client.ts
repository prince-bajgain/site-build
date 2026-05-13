import axios, { AxiosInstance } from "axios";
import API_ENDPOINTS from "@/services/api.config";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import { getResolvedBackendOrigin } from "@/lib/backend-url";
import { setupAxiosInterceptors } from "@/services/axios-interceptor";

const apiClient: AxiosInstance = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(async (config) => {
  const requestUrl = String(config.url || "");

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

export default apiClient;
