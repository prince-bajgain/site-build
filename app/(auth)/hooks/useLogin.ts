import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { loginUser } from "@/store/slices/auth.slice";
import { LoginSchema } from "@/schema/auth/login.schema";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types/auth/roles";

export const useLogin = () => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);
  const router = useRouter();

  const handleLogin = async (formData: any) => {
    const parsed = LoginSchema.safeParse(formData);
    if (!parsed.success) {
      return { success: false, errors: parsed.error.flatten() };
    }

    try {
      const result = await dispatch(loginUser(parsed.data)).unwrap();

      // Show a welcome toast ;[
      try {
        const { toast } = await import("sonner");
        const name = result?.user_data?.first_name || result?.user_data?.username || "User";
        toast.success(`Welcome back, ${name}!`);
      } catch {
        // ignore toast failures ;]
      }

      const role: string | undefined = result?.user_data?.user_type?.toLowerCase();

      if (role === UserRole.USER) {
        router.push("/family-tree/home");
      } else if (role === UserRole.UNION) {
        router.push("/union-dashboard");
      } else if (role === UserRole.SUPER || role === UserRole.ADMIN) {
        router.push("/admin-dashboard");
      } else {
        router.push("/");
      }

      return { success: true, data: result };
    } catch (err: any) {
      const message = err?.message || err || "Login failed";
      return { success: false, error: message };
    }
  };

  return { handleLogin, loading, error };
};
