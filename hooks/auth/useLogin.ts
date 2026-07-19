import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types/auth/roles";
import { LoginSchema } from "@/schema/auth/login.schema";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginUser } from "@/store/features/authentication-slice";
import type { LoginFormValues } from "@/schema/auth/login.schema";


const getErrorMessage = (error: any) => {
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;
  
  return "Login failed";
};

export const useLogin = () => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.authentication);
  const router = useRouter();

  const handleLogin = async (formData: LoginFormValues) => {
    const parsed = LoginSchema.safeParse(formData);
    if (!parsed.success) {
      return { success: false, errors: parsed.error.flatten() };
    }

    try {
      const result = await dispatch(loginUser(parsed.data)).unwrap();

      const role: string | undefined =
        result?.user_data?.user_type?.toLowerCase();

      try {
        const name =
          result?.user_data?.full_name || result?.user_data?.username || "User";
        toast.success(`Welcome back, ${name}!`);
      } catch {
        toast.error("Login Error");
      }

      if (role === UserRole.ORG || role === UserRole.STAFF) {
        router.push("/dashboard");
      } else if (role === UserRole.ADMIN) {
        router.push("/superadmin/dashboard");
      }  else if (role === UserRole.BROKER) {
        router.push("/broker/dashboard");
      } else {
        router.push("/");
      }

      return { success: true, data: result };
    } catch (err: any) {
      const message = getErrorMessage(err.message);
      return { success: false, error: message };
    }
  };

  return { handleLogin, loading, error };
};
