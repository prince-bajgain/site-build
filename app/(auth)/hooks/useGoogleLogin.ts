import { useEffect, useCallback } from "react";
import { useAppDispatch } from "@/store/hooks";
import { loginWithGoogle } from "@/store/slices/auth.slice";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types/auth/roles";

export const useGoogleLogin = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const routeAfterLogin = (result: any) => {
    // If a returnUrl query param is present (example: ?returnUrl=%2Fstories%2Fmy-story), prioritize it
    try {
      const params = new URLSearchParams(window.location.search);
      const returnUrl = params.get("returnUrl");
      if (returnUrl) {
        router.push(decodeURIComponent(returnUrl));
        return;
      }
    } catch {
      // ignore and fallback to role-based routing
    }

    const role = (result?.user_data?.role || result?.user_data?.user_type || "").toLowerCase();
    if (role === UserRole.USER) {
      router.push("/family-tree/home");
    } else if (role === UserRole.UNION) {
      router.push("/union-dashboard");
    } else if (role === UserRole.SUPER || role === UserRole.ADMIN) {
      router.push("/admin-dashboard");
    } else {
      router.push("/");
    }
  };

  const handleGoogleLogin = useCallback(async (token: string) => {
    try {
      const result = await dispatch(loginWithGoogle(token)).unwrap();

      routeAfterLogin(result);

      return { success: true, data: result };
    } catch (error: any) {
      // If the backend returned a wrapper success shape but thunk still rejected, handle it gracefully
      const serverData = error?.response?.data;
      if (serverData && (serverData?.status === "success" || serverData?.data?.access_token)) {
        // Normalize and route
        const payload = serverData.data ?? serverData;
        const normalized = {
          access_token: payload.access_token,
          refresh_token: payload.refresh_token,
          user_data: payload.user_data,
          message: serverData.message ?? "Success",
          status: serverData.status ?? "success",
        };

        // Avoid logging tokens — only log lightweight user info for debugging
        console.info("useGoogleLogin: Received success payload in error path; routing user.", {
          user_id: normalized.user_data?.id,
          username: normalized.user_data?.username,
          message: normalized.message,
        });
        routeAfterLogin(normalized);

        // Show a welcome toast
        try {
          const { toast } = await import("sonner");
          const name = normalized.user_data?.first_name || normalized.user_data?.username || "User";
          toast.success(`Welcome back, ${name}!`);
        } catch {
          /* ignore toast failure */
        }

        return { success: true, data: normalized };
      }

      // Real error — surface an error message but avoid printing opaque objects as scary errors
      const userMessage = (error?.response?.data && typeof error.response.data === "string") ? error.response.data : (error?.message || "Google login failed");

      console.warn("useGoogleLogin: API Call Error:", userMessage);

      // Show a visible toast message for users
      try {
        const { toast } = await import("sonner");
        toast.error(userMessage);
      } catch {
        /* ignore toast failure */
      }

      return {
        success: false,
        error: userMessage,
      };
    }
  }, [dispatch, router]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const clearUrlToken = () => {
      // Remove tokens from both hash and search to keep URL clean
      const url = new URL(window.location.href);

      // Remove id_token from search params
      if (url.searchParams.has("id_token")) {
        url.searchParams.delete("id_token");
      }

      // If hash contains id_token, clear the hash
      if (url.hash && url.hash.includes("id_token=")) {
        url.hash = "";
      }

      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    };

    const processLoginToken = () => {
      try {
        // First look in search params (some providers may return id_token in query)
        const searchParams = new URLSearchParams(window.location.search);
        if (searchParams.has("id_token")) {
          const idToken = searchParams.get("id_token");
          if (idToken) {
            clearUrlToken();
            handleGoogleLogin(idToken);
            return;
          }
        }

        // Next, look in hash fragment (common for implicit flow)
        const hash = window.location.hash;
        if (hash && hash.includes("id_token=")) {
          const match = hash.match(/id_token=([^&]+)/);
          const idToken = match ? match[1] : null;
          if (idToken) {
            clearUrlToken();
            handleGoogleLogin(idToken);
            return;
          }
        }

        // If there's an error param in query, log it to help debugging
        if (searchParams.has("error")) {
          console.warn("useGoogleLogin: OAuth error returned:", searchParams.get("error"));
        }

        if (hash && !hash.includes("id_token=")) {
          console.log("useGoogleLogin: Hash found but no id_token parameter detected");
        }
      } catch (err) {
        console.error("useGoogleLogin: Error processing login token:", err);
      }
    };

    processLoginToken();

    window.addEventListener("hashchange", processLoginToken);
    return () => window.removeEventListener("hashchange", processLoginToken);
  }, [handleGoogleLogin]);

  return { handleGoogleLogin };
};