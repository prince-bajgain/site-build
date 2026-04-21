import axios, { AxiosInstance } from "axios";
import { BACKEND_URL } from "@/apiConfig/backendURL";

// Token storage keys
const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";

/**
 * Get access token from localStorage
 */
export const getAccessToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  }
  return null;
};

/**
 * Get refresh token from localStorage
 */
export const getRefreshToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  }
  return null;
};

/**
 * Set access token in localStorage
 */
export const setAccessToken = (token: string): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  }
};

/**
 * Set refresh token in localStorage
 */
export const setRefreshToken = (token: string): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  }
};

/**
 * Clear both tokens from localStorage
 */
export const clearTokens = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  }
};

/**
 * Axios instance
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: BACKEND_URL,
  withCredentials: true, // keep if backend uses cookies too (safe)
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * REQUEST INTERCEPTOR
 * Attach JWT token from localStorage
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Handle FormData correctly
    if (config.data instanceof FormData) {
      if (config.headers) {
        delete (config.headers as any)["Content-Type"];
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * RESPONSE INTERCEPTOR
 * Handle 401 errors with token refresh + clean error formatting
 */
let isRefreshing = false;
let failedQueue: Array<{
  onSuccess: (token: string) => void;
  onFailure: (error: any) => void;
}> = [];

const processQueue = (error: any, token?: string) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.onFailure(error);
    } else if (token) {
      prom.onSuccess(token);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error?.response?.status;

    // Handle 401 with token refresh
    if (status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue the request
        return new Promise((onSuccess, onFailure) => {
          failedQueue.push({ onSuccess, onFailure });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const refreshTok = getRefreshToken();
        if (!refreshTok) throw new Error("No refresh token available");

        const response = await axios.post(
          `${BACKEND_URL}/api/v1/auth/token/refresh/`,
          { refresh: refreshTok }
        );

        const newAccessToken = response.data.access;
        const newRefreshToken = response.data.refresh || refreshTok;

        setAccessToken(newAccessToken);
        setRefreshToken(newRefreshToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        processQueue(null, newAccessToken);

        return apiClient(originalRequest);
      } catch (err) {
        clearTokens();
        processQueue(err);
        if (typeof window !== "undefined") {
          window.location.href = "/login";
        }
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    // Format error messages
    const data = error?.response?.data;
    let message = data?.detail || data?.message || data?.error;

    if (!message && data && typeof data === "object") {
      const fieldErrors = Object.entries(data)
        .filter(([key]) => !["status", "success"].includes(key))
        .map(([field, msgs]) => {
          const text = Array.isArray(msgs) ? msgs.join(", ") : String(msgs);
          const label =
            field.charAt(0).toUpperCase() +
            field.slice(1).replace(/_/g, " ");
          return `${label}: ${text}`;
        });

      if (fieldErrors.length) {
        message = fieldErrors.join(" | ");
      }
    }

    if (!message) {
      if (status === 400) message = "Invalid request data.";
      else if (status === 401) message = "Unauthorized. Please login again.";
      else if (status === 403) message = "You don't have permission.";
      else if (status === 404) message = "Not found.";
      else if (status >= 500) message = "Server error. Try again later.";
      else message = "Something went wrong.";
    }

    error.message = message;
    return Promise.reject(error);
  }
);

export default apiClient;