import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginUser, setUser } from "@/store/slices/auth.slice";
import { LoginSchema } from "@/schema/auth/login.schema";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types/auth/roles";
import { toast } from "sonner";
import { getCurrentOrganization } from "@/services/auth/current-user.api";
import type { LoginFormValues } from "@/schema/auth/login.schema";

const getErrorMessage = (error: unknown) => {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Login failed";
};

export const useLogin = () => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);
  const router = useRouter();

  const handleLogin = async (formData: LoginFormValues) => {
    const parsed = LoginSchema.safeParse(formData);
    if (!parsed.success) {
      return { success: false, errors: parsed.error.flatten() };
    }

    try {
      const result = await dispatch(loginUser(parsed.data)).unwrap();

      let role: string | undefined =
        result?.user_data?.user_type?.toLowerCase();
      try {
        const profileResponse = await getCurrentOrganization();
        role = profileResponse?.data?.user?.user_type?.toLowerCase() || role;
        if (profileResponse?.data?.user) {
          dispatch(setUser(profileResponse.data.user));
        }
      } catch {
        // If profile request fails, fallback to login response role.
      }

      try {
        const name =
          result?.user_data?.first_name ||
          result?.user_data?.username ||
          "User";
        toast.success(`Welcome back, ${name}!`);
      } catch {
        toast.error("Login Error");
      }

      if (role === UserRole.ORG || role === UserRole.STAFF) {
        router.push("/dashboard");
      } else if (role === UserRole.ADMIN) {
        router.push("/superadmin/dashboard");
      } else {
        router.push("/");
      }

      return { success: true, data: result };
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      return { success: false, error: message };
    }
  };

  return { handleLogin, loading, error };
};
