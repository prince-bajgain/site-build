import { User } from "@/types/auth/user.types";

const PERSISTED_AUTH_KEY = `persist:authentication`;

const readPersistedAuth = (): Record<string, any> | null => {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(PERSISTED_AUTH_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    // redux-persist may serialize nested objects as JSON strings; try to parse common fields
    const tryParse = (value: unknown) => {
      if (typeof value !== "string") return value;
      try {
        return JSON.parse(value);
      } catch {
        return value;
      }
    };

    return Object.fromEntries(
      Object.entries(parsed).map(([k, v]) => [k, tryParse(v)]),
    );
  } catch {
    return null;
  }
};

export const getAccessToken = (): string | null => {
  const auth = readPersistedAuth();
  return auth?.accessToken ?? null;
};

export const getRefreshToken = (): string | null => {
  const auth = readPersistedAuth();
  return auth?.refreshToken ?? null;
};

export const getStoredUser = (): User | null => {
  const auth = readPersistedAuth();
  return (auth?.user as User) ?? null;
};

export const getBackendDomain = (): string | null => {
  const auth = readPersistedAuth();
  return (auth?.backendDomain as string) ?? null;
};
