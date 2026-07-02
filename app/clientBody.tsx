"use client";

import { useEffect } from "react";
import { UserRole } from "@/types/auth/roles";
import { logout } from "@/store/features/authentication-slice";
import { isAuthFrontendHost } from "@/lib/frontend-url";
import { usePathname, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { fetchCommonHomePageData } from "@/store/features/website-content-slice";
import TemplateOneLayout from "@/template/(templateone)/layout";
import TemplateTwoLayout from "@/template/(templatetwo)/layout";
import TemplateFiveLayout from "@/template/(templatefive)/layout";
import TemplateFourLayout from "@/template/(templatefour)/layout";
import TemplateNineLayout from "@/template/(templateNine)/layout";
import TemplateEightLayout from "@/template/(templateeight)/layout";

const TEMPLATE_LAYOUT_IDENTIFIER_MAP: Record<
  string,
  React.ComponentType<{ children: React.ReactNode }>
> = {
  "template-5": TemplateFiveLayout,
  "template-4": TemplateFourLayout,
  "template-1": TemplateOneLayout,
  "template-2": TemplateTwoLayout,
  "template-9": TemplateNineLayout,
  "template-8": TemplateEightLayout,
};

const TEMPLATE_LAYOUT_ID_MAP: Record<
  number,
  React.ComponentType<{ children: React.ReactNode }>
> = {
  32: TemplateFiveLayout,
  31: TemplateFourLayout,
  35: TemplateOneLayout,
  33: TemplateTwoLayout,
  37: TemplateNineLayout,
  23: TemplateEightLayout,
};

export default function ClientBody({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { accessToken, user } = useAppSelector((state) => state.authentication);
  const currentOrganization = useAppSelector((state) => state.currentOrganization);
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

  const LayoutComponent =
    (currentOrganization.uniqueIdentifier &&
      TEMPLATE_LAYOUT_IDENTIFIER_MAP[currentOrganization.uniqueIdentifier]) ||
    (currentOrganization.templateId &&
      TEMPLATE_LAYOUT_ID_MAP[currentOrganization.templateId]) ||
    null;

  const isPublicWebsiteRoute =
    pathname !== "/" &&
    !pathname.startsWith("/login") &&
    !pathname.startsWith("/register") &&
    !pathname.startsWith("/dashboard") &&
    !pathname.startsWith("/superadmin") &&
    !pathname.startsWith("/auth") &&
    !pathname.startsWith("/api") &&
    !pathname.startsWith("/client") &&
    !pathname.startsWith("/settings") &&
    !pathname.startsWith("/notification") &&
    !pathname.startsWith("/plans") &&
    !pathname.startsWith("/bookings") &&
    !pathname.startsWith("/reservations") &&
    !pathname.startsWith("/rooms") &&
    !pathname.startsWith("/restaurant-menu") &&
    !pathname.startsWith("/contact-messages") &&
    !pathname.startsWith("/website-builder") &&
    !pathname.startsWith("/analytics");

  return (
    <div className="antialiased">
      {isPublicWebsiteRoute && LayoutComponent ? (
        <LayoutComponent>{children}</LayoutComponent>
      ) : (
        children
      )}
    </div>
  );
}
