import { WebStorage } from "redux-persist/es/types";

const isClient = typeof window !== "undefined";

const noopStorage: WebStorage = {
  getItem: () => Promise.resolve(null),
  setItem: () => Promise.resolve(),
  removeItem: () => Promise.resolve(),
};

const SESSION_SENTINEL_NAME = "session_active";

const getCookie = (name: string) => {
  if (typeof document === "undefined") return null;
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(";").shift();
  return null;
};

const setSessionCookie = () => {
  if (typeof document === "undefined") return;

  const secureFlag = typeof window !== "undefined" && window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${SESSION_SENTINEL_NAME}=true; path=/; SameSite=Lax${secureFlag}`;
};

const storage = isClient ? require('redux-persist/lib/storage').default : noopStorage;

const SessionSentinelStorage: WebStorage = {
  getItem: async (key: string) => {
    if (!isClient) return null;

    if (!getCookie(SESSION_SENTINEL_NAME)) {
      localStorage.removeItem(key);
      return null;
    }

    return storage.getItem(key);
  },
  setItem: async (key: string, value: string) => {
    if (!isClient) return;

    setSessionCookie();
    return storage.setItem(key, value);
  },
  removeItem: async (key: string) => {
    if (!isClient) return;
    return storage.removeItem(key);
  },
};

export const clientStorage = SessionSentinelStorage;