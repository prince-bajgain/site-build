"use client";

import { useEffect } from "react";
import { UserRole } from "@/types/auth/roles";
import { logout } from "@/store/features/authentication-slice";
import { isAuthFrontendHost } from "@/lib/frontend-url";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCommonHomePageData } from "@/store/features/website-content-slice";

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { accessToken, user } = useAppSelector((state) => state.authentication);
  const isAuthHost = isAuthFrontendHost();
  const websiteContentStatus = useAppSelector(
    (state) => state.websiteContent.status,
  );

  useEffect(() => {
    document.body.className = "antialiased";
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

  useEffect(() => {
    // Fetch common home page data on client startup for all hosts except the restricted auth host
    if (
      !isAuthHost &&
      (websiteContentStatus === "idle" || websiteContentStatus === "failed")
    ) {
      dispatch(fetchCommonHomePageData());
    }
  }, [dispatch, isAuthHost, websiteContentStatus]);

  // if (!accessToken && !isPublic) {
  //   return null;
  // }

  return <div className="antialiased">{children}</div>;
}
