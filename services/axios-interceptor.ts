import { Mutex } from "async-mutex";
import { AxiosInstance, AxiosHeaders } from "axios";
import { logout, setRefreshToken } from "@/store/features/authentication-slice";

export const setupAxiosInterceptors = (axiosInstance: AxiosInstance) => {
  const refreshMutex = new Mutex();

  // Attach access token to every request
  axiosInstance.interceptors.request.use(async (config) => {
    try {
      const { store } = await import("@/store/store");
      const token = store.getState().authentication.accessToken;
      if (token) {
        if (!config.headers) config.headers = new AxiosHeaders();
        else if (!(config.headers instanceof AxiosHeaders))
          config.headers = new AxiosHeaders(config.headers);
        config.headers.set("Authorization", `Bearer ${token}`);
      }
    } catch (e) {
      // If store isn't available yet, continue without token
    }

    return config;
  });

  // Handle 401 + token refresh
  axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const result = await refreshMutex.runExclusive(async () => {
            const { store } = await import("@/store/store");
            const refreshTok = store.getState().authentication.refreshToken;
            if (!refreshTok) throw new Error("No refresh token available");
            return store.dispatch(setRefreshToken(refreshTok));
          });

          const newToken = result.payload;

          if (!originalRequest.headers)
            originalRequest.headers = new AxiosHeaders();
          else if (!(originalRequest.headers instanceof AxiosHeaders))
            originalRequest.headers = new AxiosHeaders(originalRequest.headers);

          originalRequest.headers.set("Authorization", `Bearer ${newToken}`);
          return axiosInstance(originalRequest);
        } catch (err) {
          try {
            const { store } = await import("@/store/store");
            store.dispatch(logout());
          } catch (e) {
            // ignore
          }

          if (typeof window !== "undefined") window.location.href = "/login";
          return Promise.reject(err);
        }
      }

      return Promise.reject(error);
    },
  );
};
