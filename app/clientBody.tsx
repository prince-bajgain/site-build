"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { PUBLIC_ROUTES } from "@/constants/public-routes";
import { UserRole } from "@/types/auth/roles";

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { accessToken, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    document.body.className = "antialiased";
  }, []);

  const isPublic = PUBLIC_ROUTES.some((route) => {
    if (route === "/") return pathname === "/";
    return pathname === route || pathname.startsWith(`${route}/`);
  });

  useEffect(() => {
    if (!accessToken && !isPublic) {
      const returnUrl = encodeURIComponent(pathname);
      router.push(`/login?returnUrl=${returnUrl}`);
    }

    if (accessToken && user) {
      const userRole = user.user_type?.toLowerCase();
      // Route admins and supers to admin dashboard, unions to union dashboard, users to family tree
      if ([UserRole.ADMIN, UserRole.SUPER].includes(userRole as UserRole)) {
        if (!pathname.startsWith("/admin-dashboard")) {
          router.push("/admin-dashboard");
        }
      } else if (userRole === UserRole.UNION) {
        if (!pathname.startsWith("/union-dashboard")) {
          router.push("/union-dashboard");
        }
      } else if (userRole === UserRole.USER) {
        if (!pathname.startsWith("/family-tree")) {
          router.push("/family-tree/home");
        }
      }
    }
  }, [pathname, accessToken, router, isPublic, user]);

  if (!accessToken && !isPublic) {
    return null;
  }

  return <div className="antialiased">{children}</div>;
}
