import { UserRole } from "@/types/auth/roles";
import API_ENDPOINTS from "@/services/api.config";
import { getBackendDomain, getStoredUser } from "@/services/token-storage";

const BACKEND_ORIGIN_STORAGE_KEY = "backend-origin";
const resolvedTenantOrigins = new Map<string, string>();
const pendingTenantOrigins = new Map<string, Promise<string>>();

const DEFAULT_BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_SERVER_URL ||
  "https://templates-api.hamroyouthit.com";

const APP_HOSTNAME = new URL(
  process.env.NEXT_PUBLIC_FRONTEND_URL!
).hostname;

const isLocalHostname = (hostname: string) =>
  hostname === "localhost" ||
  hostname === "127.0.0.1" ||
  hostname === "[::1]" ||
  hostname.endsWith(".localhost");

const isTenantFrontendHostname = (hostname: string) =>
  hostname !== APP_HOSTNAME &&
  hostname.endsWith(`.${APP_HOSTNAME}`);

const isDefaultAppFrontendHostname = (hostname: string) =>
  hostname === "localhost" ||
  hostname === "127.0.0.1" ||
  hostname === "[::1]" ||
  hostname === APP_HOSTNAME;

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

const isNoOrganizationFoundResponse = (payload: any) =>
  payload?.status === "error" &&
  payload?.message === "No organization found for the given origin";

const extractDomainCandidate = (
  payload: any,
  frontendHostname: string,
): string | null => {
  const data = payload?.data ?? payload;
  const organizations = data?.data ?? [];

  if (Array.isArray(organizations) && organizations.length > 0) {
    const currentOrg = organizations.find((org: any) => {
      const orgDomain = String(org?.frontend_domain ?? "");
      const cleaned =
        orgDomain
          .replace(/^https?:\/\//, "")
          .split("/")[0]
          ?.split(":")[0] || "";
      return cleaned.toLowerCase() === frontendHostname.toLowerCase();
    });

    if (currentOrg) {
      const candidate =
        currentOrg?.backend_domain ??
        currentOrg?.domain?.domain ??
        currentOrg?.organization?.domain?.domain ??
        currentOrg?.organization?.domain ??
        currentOrg?.domain ??
        null;
      if (typeof candidate === "string") return candidate;
    }
  }

  const candidate =
    data?.backend_domain ??
    data?.domain?.domain ??
    data?.organization?.domain?.domain ??
    data?.organization?.domain ??
    data?.domain ??
    null;

  return typeof candidate === "string" ? candidate : null;
};

const isSuperAdminUser = () => {
  if (typeof window === "undefined") return false;

  const storedUser = getStoredUser();
  return String(storedUser?.user_type ?? "").toLowerCase() === UserRole.ADMIN;
};

const resolveTenantBackendOrigin = async (
  frontendOrigin: string,
  frontendHost: string,
  defaultOrigin: string,
) => {
  const existingPending = pendingTenantOrigins.get(frontendHost);
  if (existingPending) return existingPending;

  console.log("endpoint",API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION);

  const requestPromise = (async () => {
    console.log("endpoint1",API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION);
    const response = await fetch(`${API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        Origin: frontendOrigin,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to resolve current organization backend domain");
    }

    console.log("Response while resolving tenant backend origin:",response.ok)

    const payload = await response.json();

    console.log("Response payload:",payload)
    if (isNoOrganizationFoundResponse(payload)) {
      console.log("Inside not organization response found")
      const fallbackOrigin = readCachedOrigin(frontendHost) || defaultOrigin;
      console.log("Falback origin :",fallbackOrigin)
      resolvedTenantOrigins.set(frontendHost, fallbackOrigin);
      cacheOrigin(frontendHost, fallbackOrigin);
      return fallbackOrigin;
    }

    const candidateDomain = extractDomainCandidate(
      payload,
      frontendHost.split(":")[0],
    );

    console.log("Candidate Domain:",candidateDomain)
    if (!candidateDomain) {
      console.log("No candidate domain")
      throw new Error(
        "Current organization response did not include backend domain",
      );
    }

    const resolvedOrigin = normalizeOrigin(candidateDomain, "https:");
    console.log("REsoolved origin:",resolvedOrigin)
    resolvedTenantOrigins.set(frontendHost, resolvedOrigin);
    cacheOrigin(frontendHost, resolvedOrigin);
    return resolvedOrigin;
  })()
    .catch((error) => {
      console.log("Inside catch:",error)
      const fallbackOrigin = readCachedOrigin(frontendHost) || defaultOrigin;
      resolvedTenantOrigins.set(frontendHost, fallbackOrigin);
      cacheOrigin(frontendHost, fallbackOrigin);
      return fallbackOrigin;
    })
    .finally(() => {
      pendingTenantOrigins.delete(frontendHost);
    });

  pendingTenantOrigins.set(frontendHost, requestPromise);
  return requestPromise;
};

export const getResolvedBackendOrigin = async () => {
  const frontendOrigin = getFrontendOrigin();
  const frontendUrl = new URL(frontendOrigin);
  const frontendHost = frontendUrl.host;

  const frontendHostname = frontendUrl.hostname;

  const defaultOrigin = normalizeOrigin(DEFAULT_BACKEND_ORIGIN, "https:");

  console.log("Frontend Origin Axios:", frontendOrigin)
  console.log("Frontend URL Axios:", frontendUrl)
  console.log("Frontend Hostname Axios:", frontendHostname)
  console.log("Default Origin Axios:", defaultOrigin)

  if (typeof window === "undefined") {
    console.log("Inside server")
    return defaultOrigin;
  }

  if (isSuperAdminUser()) {
    console.log("Inside superadmin")
    cacheOrigin(frontendHost, defaultOrigin);
    return defaultOrigin;
  }

  const storedBackendDomain = getBackendDomain();

  console.log("Stored Backned domain:", storedBackendDomain)
  if (storedBackendDomain) {
    console.log("Inside storebackend domain")
    const storedOrigin = normalizeOrigin(storedBackendDomain, "https:");

    console.log("Stored origin:", storedOrigin)
    cacheOrigin(frontendHost, storedOrigin);
    return storedOrigin;
  }

  if (isTenantFrontendHostname(frontendHostname)) {
    console.log("Inside tenant")
    const resolvedTenantOrigin = resolvedTenantOrigins.get(frontendHost);
    console.log("Resolved frontend origin :", resolvedTenantOrigin)
    if (resolvedTenantOrigin) return resolvedTenantOrigin;

    return resolveTenantBackendOrigin(
      frontendOrigin,
      frontendHost,
      defaultOrigin,
    );
  }

  const isDefaultAppFrontend = isDefaultAppFrontendHostname(frontendHostname);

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

  resolvedTenantOrigins.clear();
  pendingTenantOrigins.clear();

  const keysToDelete: string[] = [];

  for (let index = 0; index < window.localStorage.length; index += 1) {
    const key = window.localStorage.key(index);
    if (key?.startsWith(`${BACKEND_ORIGIN_STORAGE_KEY}:`)) {
      keysToDelete.push(key);
    }
  }

  keysToDelete.forEach((key) => window.localStorage.removeItem(key));
};
