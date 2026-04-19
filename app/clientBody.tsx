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
      if ([UserRole.ADMIN].includes(userRole as UserRole)) {
        if (isAuthEntryPage && !pathname.startsWith("/superadmin/dashboard")) {
          router.replace("/superadmin/dashboard");
        }
      } else if (userRole === UserRole.ORG || userRole === UserRole.STAFF) {
        if (isAuthEntryPage && !pathname.startsWith("/dashboard")) {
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
