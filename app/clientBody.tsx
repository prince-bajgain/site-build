"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { UserRole } from "@/types/auth/roles";
import { logout } from "@/store/slices/auth.slice";
import { isLocalFrontendHost } from "@/lib/frontend-url";

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { accessToken, user } = useAppSelector((state) => state.auth);
  const isAuthHost = isLocalFrontendHost();

  useEffect(() => {
    document.body.className = "antialiased";

    if (typeof window !== "undefined") {
      localStorage.removeItem("persist:auth");
    }
  }, []);

  const isAuthEntryPage =
    pathname === "/" || pathname === "/login" || pathname === "/register";

  useEffect(() => {
    if (accessToken && !user) {
      dispatch(logout());
    }
  }, [accessToken, dispatch, user]);

  useEffect(() => {
    // if (!accessToken && !isPublic) {
    //   const returnUrl = encodeURIComponent(pathname);
    //   router.push(`/login?returnUrl=${returnUrl}`);
    // }

    if (accessToken && user && isAuthHost) {
      const userRole = user.user_type?.toLowerCase();
      if ([UserRole.ADMIN].includes(userRole as UserRole)) {
        if (isAuthEntryPage && !pathname.startsWith("/superadmin/dashboard")) {
          router.replace("/superadmin/dashboard");
        }
      } else if (userRole === UserRole.ORG || userRole === UserRole.STAFF) {
        if (isAuthEntryPage && !pathname.startsWith("/dashboard")) {
          router.replace("/dashboard");
        }
      }
    }
  }, [pathname, accessToken, router, isAuthEntryPage, user, isAuthHost]);

  // if (!accessToken && !isPublic) {
  //   return null;
  // }

  return <div className="antialiased">{children}</div>;
}
