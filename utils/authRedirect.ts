"use client";

import { useEffect } from "react";
import { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types/auth/roles";

export default function AuthRedirect() {
  const router = useRouter();

  const { user, accessToken } = useSelector(
    (state: RootState) => state.authentication,
  );

  const auth = Boolean(accessToken);
  const userRole = user?.user_type?.toLowerCase();

  useEffect(() => {
    if (!auth) {
      router.replace("/login");
      return;
    }

    if (userRole === UserRole.ADMIN) {
      router.replace("/superadmin/dashboard");
      return;
    }

    router.replace("/dashboard");
  }, [auth, router, userRole]);

  return null;
}
