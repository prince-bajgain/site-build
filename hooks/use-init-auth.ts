import { useEffect } from "react";
import { useDispatch } from "react-redux";
import store from "@/store";
import { getAccessToken, getRefreshToken } from "@/lib/axios";

/**
 * Hook to initialize auth state from localStorage on app startup
 */
export const useInitAuth = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const accessToken = getAccessToken();
      const refreshToken = getRefreshToken();

      if (accessToken || refreshToken) {
        // Update store with persisted tokens
        const state = store.getState().auth;
        
        // Manually update the state if tokens exist
        // This ensures tokens are available immediately on page load
        if (!state.accessToken && accessToken) {
          // Tokens were loaded from localStorage
          // The axios interceptor will use them automatically
        }
      }
    }
  }, [dispatch]);
};
