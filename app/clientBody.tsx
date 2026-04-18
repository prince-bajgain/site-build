"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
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

  const isAuthEntryPage = pathname === "/" || pathname === "/login" || pathname === "/register";

  useEffect(() => {
    // if (!accessToken && !isPublic) {
    //   const returnUrl = encodeURIComponent(pathname);
    //   router.push(`/login?returnUrl=${returnUrl}`);
    // }

    if (accessToken && user) {
      const userRole = user.user_type?.toLowerCase();
      if ([UserRole.ADMIN, UserRole.SUPER, UserRole.ORG].includes(userRole as UserRole)) {
        if (isAuthEntryPage && !pathname.startsWith("/admin-dashboard")) {
          router.replace("/admin-dashboard");
        }
      } else if (userRole === UserRole.USER) {
        if (isAuthEntryPage && !pathname.startsWith("/hotel-setup")) {
          router.replace("/hotel-setup");
        }
      }
    }
  }, [pathname, accessToken, router, isAuthEntryPage, user]);

  // if (!accessToken && !isPublic) {
  //   return null;
  // }

  return <div className="antialiased">{children}</div>;
}
