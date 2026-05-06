const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "::1"]);

export const APP_FRONTEND_HOST =
  process.env.NEXT_PUBLIC_APP_FRONTEND_HOST || "app.sajilows.com";

export const normalizeHostname = (hostname: string) =>
  hostname.trim().toLowerCase().replace(/:\d+$/, "");

export const isAppFrontendHostname = (hostname: string | null | undefined) => {
  if (!hostname) return false;

  return normalizeHostname(hostname) === APP_FRONTEND_HOST;
};

export const isAuthFrontendHostname = (hostname: string | null | undefined) => {
  if (!hostname) return false;

  return LOCAL_HOSTNAMES.has(normalizeHostname(hostname)) || isAppFrontendHostname(hostname);
};

export const isAuthFrontendHost = () => {
  if (typeof window === "undefined") return false;

  return isAuthFrontendHostname(window.location.hostname);
};

export const isLocalFrontendHost = () => {
  if (typeof window === "undefined") return false;

  return LOCAL_HOSTNAMES.has(normalizeHostname(window.location.hostname));
};