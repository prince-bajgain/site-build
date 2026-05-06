const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const BACKEND_DOMAIN_KEY = "backend_domain";
const AUTH_USER_KEY = "auth_user";
const BACKEND_ORIGIN_STORAGE_KEY = "website-builder:backend-origin";

const normalizeStoredToken = (value: string | null): string | null => {
  if (!value) return null;

  const trimmed = value.trim();
  if (!trimmed || trimmed === "null" || trimmed === "undefined" || trimmed === '""') {
    return null;
  }

  if (
    trimmed.length >= 2 &&
    ((trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'")))
  ) {
    const unquoted = trimmed.slice(1, -1).trim();
    return unquoted || null;
  }

  return trimmed;
};

export const getAccessToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return normalizeStoredToken(localStorage.getItem(ACCESS_TOKEN_KEY));
};

export const getRefreshToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return normalizeStoredToken(localStorage.getItem(REFRESH_TOKEN_KEY));
};

export const setAccessToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACCESS_TOKEN_KEY, token);
};

export const setRefreshToken = (token: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(REFRESH_TOKEN_KEY, token);
};

export const getBackendDomain = (): string | null => {
  if (typeof window === "undefined") return null;
  return normalizeStoredToken(localStorage.getItem(BACKEND_DOMAIN_KEY));
};

export const setBackendDomain = (domain: string): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(BACKEND_DOMAIN_KEY, domain);
};

export const getStoredUser = <T>(): T | null => {
  if (typeof window === "undefined") return null;

  const rawValue = localStorage.getItem(AUTH_USER_KEY);
  if (!rawValue) return null;

  try {
    return JSON.parse(rawValue) as T;
  } catch {
    return null;
  }
};

export const setStoredUser = (user: unknown): void => {
  if (typeof window === "undefined") return;

  if (!user) {
    localStorage.removeItem(AUTH_USER_KEY);
    return;
  }

  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
};

export const clearTokens = (): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(BACKEND_DOMAIN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);

  const keysToDelete: string[] = [];
  for (let index = 0; index < localStorage.length; index += 1) {
    const key = localStorage.key(index);
    if (key?.startsWith(`${BACKEND_ORIGIN_STORAGE_KEY}:`)) {
      keysToDelete.push(key);
    }
  }

  keysToDelete.forEach((key) => localStorage.removeItem(key));
};