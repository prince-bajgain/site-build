const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "::1"]);

export const APP_FRONTEND_HOST =
  process.env.NEXT_PUBLIC_APP_FRONTEND_HOST || "app.sajilows.com" || "sajilows-app.hamroyouthit.com";

const APP_FRONTEND_HOST_ALIASES = new Set([
  "app.sajilows.com",
  "app.sajillows.com",
  "sajilows-app.hamroyouthit.com"
]);

const extractHostLikeValue = (value: string) => {
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return "";

  const withoutList = trimmed.split(",")[0]?.trim() ?? "";
  const withoutScheme = withoutList.replace(/^https?:\/\//, "");
  const withoutPath = withoutScheme.split("/")[0] ?? "";
  const withoutPort = withoutPath.replace(/:\d+$/, "");
  return withoutPort;
};

export const normalizeHostname = (hostname: string) =>
  extractHostLikeValue(hostname);

export const isAppFrontendHostname = (hostname: string | null | undefined) => {
  if (!hostname) return false;

  const normalized = normalizeHostname(hostname);
  return (
    normalized === normalizeHostname(APP_FRONTEND_HOST) ||
    APP_FRONTEND_HOST_ALIASES.has(normalized)
  );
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