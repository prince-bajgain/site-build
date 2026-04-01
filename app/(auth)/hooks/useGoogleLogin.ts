import { useEffect, useCallback } from "react";
import { useAppDispatch } from "@/store/hooks";
import { loginWithGoogle } from "@/store/slices/auth.slice";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types/auth/roles";
import { toast } from "sonner";

export const useGoogleLogin = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const routeAfterLogin = (result: any) => {
    const role = (result?.user_data?.role || result?.user_data?.user_type || "").toLowerCase();
    if (role === UserRole.USER) {
      router.push("/hotel-setup");
      return;
    }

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

    if (role === UserRole.SUPER || role === UserRole.ADMIN) {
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
      const serverData = error?.response?.data;
      if (serverData && (serverData?.status === "success" || serverData?.data?.access_token)) {
        const payload = serverData.data ?? serverData;
        const normalized = {
          access_token: payload.access_token,
          refresh_token: payload.refresh_token,
          user_data: payload.user_data,
          message: serverData.message ?? "Success",
          status: serverData.status ?? "success",
        };

        console.info("useGoogleLogin: Received success payload in error path; routing user.", {
          user_id: normalized.user_data?.id,
          username: normalized.user_data?.username,
          message: normalized.message,
        });
        routeAfterLogin(normalized);

        try {
          const { toast } = await import("sonner");
          const name = normalized.user_data?.first_name || normalized.user_data?.username || "User";
          toast.success(`Welcome back, ${name}!`);
        } catch {
          toast.error("Login failed");
        }

        return { success: true, data: normalized };
      }

      const userMessage = (error?.response?.data && typeof error.response.data === "string") ? error.response.data : (error?.message || "Google login failed");

      console.warn("useGoogleLogin: API Call Error:", userMessage);
      try {
        const { toast } = await import("sonner");
        toast.error(userMessage);
      } catch {
        toast.error("Google login failed")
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
        const searchParams = new URLSearchParams(window.location.search);
        if (searchParams.has("id_token")) {
          const idToken = searchParams.get("id_token");
          if (idToken) {
            clearUrlToken();
            handleGoogleLogin(idToken);
            return;
          }
        }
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