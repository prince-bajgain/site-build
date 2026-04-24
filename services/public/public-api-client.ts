import axios, { AxiosHeaders, type AxiosInstance } from "axios";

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

publicApiClient.interceptors.request.use((config) => {
  const frontendOrigin = getFrontendOrigin();
  const frontendHost = new URL(frontendOrigin).host;

  if (!config.headers) config.headers = new AxiosHeaders();
  else if (!(config.headers instanceof AxiosHeaders)) {
    config.headers = new AxiosHeaders(config.headers);
  }

  config.headers.set("X-Frontend-Origin", frontendOrigin);
  config.headers.set("X-Frontend-Host", frontendHost);

  return config;
});

export default publicApiClient;