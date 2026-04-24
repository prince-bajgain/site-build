import publicApiClient from "@/services/public/public-api-client";

const BACKEND_ORIGIN_STORAGE_KEY = "website-builder:backend-origin";

const DEFAULT_BACKEND_ORIGIN =
  process.env.NEXT_PUBLIC_SERVER_URL || "https://templates-api.hamroyouthit.com";

const normalizeOrigin = (value: string) => {
  try {
    return new URL(value).origin;
  } catch {
    return `https://${value.replace(/\/+$/, "")}`;
  }
};

const readCachedOrigin = () => {
  if (typeof window === "undefined") return null;

  const cached = window.localStorage.getItem(BACKEND_ORIGIN_STORAGE_KEY);
  return cached ? normalizeOrigin(cached) : null;
};

const cacheOrigin = (origin: string) => {
  if (typeof window === "undefined") return;

  window.localStorage.setItem(BACKEND_ORIGIN_STORAGE_KEY, origin);
};

let pendingOriginRequest: Promise<string> | null = null;

export const getResolvedBackendOrigin = async () => {
  const cachedOrigin = readCachedOrigin();
  if (cachedOrigin) return cachedOrigin;

  if (pendingOriginRequest) return pendingOriginRequest;

  pendingOriginRequest = (async () => {
    try {
      const response = await publicApiClient.get(
        "/v1/customer/client/get-current-organization/"
      );

      const backendDomain = response?.data?.domain?.domain;
      if (backendDomain) {
        const resolvedOrigin = normalizeOrigin(backendDomain);
        cacheOrigin(resolvedOrigin);
        return resolvedOrigin;
      }
    } catch {
      // Fall back to the configured backend origin below.
    }

    return normalizeOrigin(DEFAULT_BACKEND_ORIGIN);
  })().finally(() => {
    pendingOriginRequest = null;
  });

  return pendingOriginRequest;
};

export const clearResolvedBackendOrigin = () => {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem(BACKEND_ORIGIN_STORAGE_KEY);
};