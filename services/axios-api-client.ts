import axios, { AxiosInstance } from "axios";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import { setupAxiosInterceptors } from "@/services/axios-interceptor";
import { getResolvedBackendOrigin } from "@/lib/backend-url";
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
  config.baseURL = await getResolvedBackendOrigin();
  return config;
});

setupAxiosInterceptors(apiClient);

export { getAccessToken, getRefreshToken, setAccessToken, setRefreshToken, clearTokens };
export default apiClient;
