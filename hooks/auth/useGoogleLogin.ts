import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types/auth/roles";
import { useEffect, useCallback } from "react";
import { useAppDispatch } from "@/store/hooks";
import { loginWithGoogle } from "@/store/features/authentication-slice";
import { normalizeAuthResponse } from "@/services/auth/auth-response-normalizer";

type AuthRoutePayload = {
  user_data?: {
    role?: string;
    user_type?: string;
    full_name?: string;
    username?: string;
    id?: number;
  };
};

type GoogleErrorData = {
  status?: string;
  data?: { access_token?: string; access?: string };
  access_token?: string;
  access?: string;
};

const isGoogleErrorData = (value: unknown): value is GoogleErrorData => {
  return Boolean(value && typeof value === "object");
};

export const useGoogleLogin = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const routeAfterLogin = useCallback(
    async (result: AuthRoutePayload) => {
      const role = (
        result?.user_data?.role ||
        result?.user_data?.user_type ||
        ""
      ).toLowerCase();

      if (role === UserRole.ORG || role === UserRole.STAFF) {
        router.push("/dashboard");
        return;
      } else if (role === UserRole.ADMIN) {
        router.push("/superadmin/dashboard");
      } else if (role === UserRole.BROKER) {
        router.push("/broker/dashboard");
      } else {
        router.push("/");
      }
    },
    [router],
  );

  const handleGoogleLogin = useCallback(
    async (token: string) => {
      try {
        const result = await dispatch(loginWithGoogle(token)).unwrap();

        await routeAfterLogin(result);

        return { success: true, data: result };
      } catch (error: unknown) {
        const errorRecord = error as {
          response?: {
            data?: GoogleErrorData | string;
          };
          message?: string;
        };
        const serverData = errorRecord?.response?.data;
        const parsedServerData = isGoogleErrorData(serverData)
          ? serverData
          : null;
        if (
          parsedServerData &&
          (parsedServerData.status === "success" ||
            parsedServerData.data?.access_token ||
            parsedServerData.data?.access ||
            parsedServerData.access_token ||
            parsedServerData.access)
        ) {
          const normalized = normalizeAuthResponse(parsedServerData);

          console.info(
            "useGoogleLogin: Received success payload in error path; routing user.",
            {
              user_id: normalized.user_data?.id,
              username: normalized.user_data?.username,
              message: normalized.message,
            },
          );
          await routeAfterLogin(normalized);

          try {
            const name =
              normalized.user_data?.full_name ||
              normalized.user_data?.username ||
              "User";
            toast.success(`Welcome back, ${name}!`);
          } catch {
            toast.error("Login failed");
          }

          return { success: true, data: normalized };
        }

        const userMessage =
          typeof serverData === "string"
            ? serverData
            : errorRecord?.message || "Google login failed";

        console.warn("useGoogleLogin: API Call Error:", userMessage);
        try {
          toast.error(userMessage);
        } catch {
          toast.error("Google login failed");
        }

        return {
          success: false,
          error: userMessage,
        };
      }
    },
    [dispatch, routeAfterLogin],
  );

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

      window.history.replaceState(
        null,
        "",
        url.pathname + url.search + url.hash,
      );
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
          console.warn(
            "useGoogleLogin: OAuth error returned:",
            searchParams.get("error"),
          );
        }

        if (hash && !hash.includes("id_token=")) {
          console.error(
            "useGoogleLogin: Hash found but no id_token parameter detected",
          );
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
