import { getBackendDomain } from "@/services/token-storage";
import { UserRole } from "@/types/auth/roles";
import type { User } from "@/types/auth/user.types";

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

const getFrontendOrigin = () => {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }

  return process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";
};

const isSuperAdminUser = () => {
  if (typeof window === "undefined") return false;

  const rawUser = window.localStorage.getItem("auth_user");
  if (!rawUser) return false;

  try {
    const parsedUser = JSON.parse(rawUser) as User;
    return String(parsedUser?.user_type ?? "").toLowerCase() === UserRole.ADMIN;
  } catch {
    return false;
  }
};

export const getResolvedBackendOrigin = async () => {
  const frontendOrigin = getFrontendOrigin();
  const frontendUrl = new URL(frontendOrigin);
  const frontendHost = frontendUrl.host;

  const frontendHostname = frontendUrl.hostname;

  const defaultOrigin = normalizeOrigin(DEFAULT_BACKEND_ORIGIN, "https:");

  if (isSuperAdminUser()) {
    cacheOrigin(frontendHost, defaultOrigin);
    return defaultOrigin;
  }

  const storedBackendDomain = getBackendDomain();
  if (storedBackendDomain) {
    const storedOrigin = normalizeOrigin(storedBackendDomain, "https:");
    cacheOrigin(frontendHost, storedOrigin);
    return storedOrigin;
  }

  const isDefaultAppFrontend =
    (frontendHostname === "localhost" && (frontendUrl.port === "" || frontendUrl.port === "3000")) ||
    frontendHostname === "app.sajilows.com";

  if (isDefaultAppFrontend) {
    cacheOrigin(frontendHost, defaultOrigin);
    return defaultOrigin;
  }

  const cachedOrigin = readCachedOrigin(frontendHost);
  if (cachedOrigin) return cachedOrigin;

  return defaultOrigin;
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
