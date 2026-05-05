import axios from "axios";
import API_ENDPOINTS from "@/services/api.config";
import { getAccessToken } from "@/services/token-storage";

const BACKEND_ORIGIN_STORAGE_KEY = "website-builder:backend-origin";

const DEFAULT_BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  "https://templates-api.hamroyouthit.com";

const isLocalHostname = (hostname: string) =>
  hostname === "localhost" ||
  hostname === "127.0.0.1" ||
  hostname === "[::1]" ||
  hostname.endsWith(".localhost");

const normalizeOrigin = (
  value: string,
  fallbackProtocol: "http:" | "https:" = "https:",
) => {
  try {
    return new URL(value).origin;
  } catch {
    const cleanedValue = value.replace(/^\/+|\/+$/g, "");
    const host = cleanedValue.split("/")[0];
    const hostname = host.split(":")[0];
    const protocol = isLocalHostname(hostname)
      ? "http"
      : fallbackProtocol === "http:"
        ? "http"
        : "https";

    return `${protocol}://${cleanedValue}`;
  }
};

const getCacheKeyForHost = (frontendHost: string) =>
  `${BACKEND_ORIGIN_STORAGE_KEY}:${frontendHost}`;

const readCachedOrigin = (frontendHost: string) => {
  if (typeof window === "undefined") return null;

  const cached = window.localStorage.getItem(getCacheKeyForHost(frontendHost));
  return cached ? normalizeOrigin(cached) : null;
};

const cacheOrigin = (frontendHost: string, origin: string) => {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(getCacheKeyForHost(frontendHost), origin);
};

const pendingOriginRequests = new Map<string, Promise<string>>();

const getFrontendOrigin = () => {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }

  return process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";
};

const getBackendDomainFromPayload = (payload: any): string | null => {
  return (
    payload?.data?.domain?.domain ||
    payload?.data?.domain ||
    payload?.domain?.domain ||
    payload?.domain ||
    payload?.data?.client?.backend_domain ||
    payload?.data?.client?.domain ||
    null
  );
};

export const getResolvedBackendOrigin = async () => {
  const frontendOrigin = getFrontendOrigin();
  const frontendUrl = new URL(frontendOrigin);
  const frontendHost = frontendUrl.host;
  const frontendProtocol =
    frontendUrl.protocol === "http:" ? "http:" : "https:";

  const frontendHostname = frontendUrl.hostname;

  const isDefaultAppFrontend =
    (frontendHostname === "localhost" && (frontendUrl.port === "" || frontendUrl.port === "3000")) ||
    frontendHostname === "app.sajilows.com";

  if (isDefaultAppFrontend) {
    const defaultOrigin = normalizeOrigin(DEFAULT_BACKEND_ORIGIN, "https:");
    cacheOrigin(frontendHost, defaultOrigin);
    return defaultOrigin;
  }

  const cachedOrigin = readCachedOrigin(frontendHost);
  if (cachedOrigin) return cachedOrigin;

  const pendingOriginRequest = pendingOriginRequests.get(frontendHost);
  if (pendingOriginRequest) return pendingOriginRequest;

  const requestPromise = (async () => {
    try {
      const token = getAccessToken();
      const response = await axios.get(
        API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION,
        {
          withCredentials: true,
          headers: {
            "X-Frontend-Origin": frontendOrigin,
            "X-Frontend-Host": frontendHost,
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        },
      );

      const backendDomain = getBackendDomainFromPayload(response?.data);
      if (backendDomain) {
        const resolvedOrigin = normalizeOrigin(backendDomain, frontendProtocol);
        cacheOrigin(frontendHost, resolvedOrigin);
        return resolvedOrigin;
      }
    } catch {
      // Fall back to the configured backend origin below.
    }

    return normalizeOrigin(DEFAULT_BACKEND_ORIGIN, "https:");
  })().finally(() => {
    pendingOriginRequests.delete(frontendHost);
  });

  pendingOriginRequests.set(frontendHost, requestPromise);

  return requestPromise;
};

export const clearResolvedBackendOrigin = () => {
  if (typeof window === "undefined") return;

  const keysToDelete: string[] = [];

  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index);
    if (key?.startsWith(`${BACKEND_ORIGIN_STORAGE_KEY}:`)) {
      keysToDelete.push(key);
    }
  }

  keysToDelete.forEach((key) => window.localStorage.removeItem(key));
};
