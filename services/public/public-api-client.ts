import axios, { AxiosHeaders, type AxiosInstance } from "axios";
import { getResolvedBackendOrigin } from "@/lib/backend-url";

const getFrontendOrigin = () => {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }

  return process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";
};

const publicApiClient: AxiosInstance = axios.create({
  baseURL: "/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

publicApiClient.interceptors.request.use(async (config) => {
  const frontendOrigin = getFrontendOrigin();
  const frontendHost = new URL(frontendOrigin).host;
  const resolvedOrigin = await getResolvedBackendOrigin();

  if (!config.url || !/^https?:\/\//i.test(config.url)) {
    config.baseURL = `${resolvedOrigin}/api`;
  }

  if (!config.headers) config.headers = new AxiosHeaders();
  else if (!(config.headers instanceof AxiosHeaders)) {
    config.headers = new AxiosHeaders(config.headers);
  }

  // config.headers.set("X-Frontend-Origin", frontendOrigin);
  // config.headers.set("X-Frontend-Host", frontendHost);

  return config;
});

export default publicApiClient;