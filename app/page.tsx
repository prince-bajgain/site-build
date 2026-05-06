import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactElement } from "react";
import TemplateOneAboutPage from "./(templateone)/tempone-about/page";
import TemplateTwoAboutPage from "./(templatetwo)/temptwo-about/page";
import TempFiveHomePage from "./(templatefive)/home/page";
import TempFourHomePage from "./(templatefour)/tempfour-home/page";
import {
  isAuthFrontendHostname,
  normalizeHostname,
} from "@/lib/frontend-url";
import API_ENDPOINTS from "@/services/api.config";

const TEMPLATE_MAP: Record<number, () => Promise<ReactElement> | ReactElement> = {
  35: TemplateOneAboutPage,
  33: TemplateTwoAboutPage,
  32: TempFiveHomePage,
  31: TempFourHomePage,
  30: TempFiveHomePage,
  29: TempFourHomePage,
  27: TemplateOneAboutPage,
  28: TemplateTwoAboutPage,
};

type ApiResponse = {
  data?: {
    data?: Array<{
      template?: {
        id?: number;
      };
      frontend_domain?: string;
    }>;
  };
};

export default async function Page() {
  const requestHeaders = await headers();

  const rawHost = (requestHeaders.get("x-forwarded-host") || requestHeaders.get("host") || "")
    .split(",")[0]
    .trim();
  const hostname = normalizeHostname(rawHost);
  const protocol = requestHeaders.get("x-forwarded-proto") || "http";
  const frontendOrigin = requestHeaders.get("origin") || `${protocol}://${rawHost}`;

  if (hostname === "app.sajilows.com") {
    redirect("https://app.sajilows.com/login");
  }

  if (isAuthFrontendHostname(hostname)) {
    redirect("/login");
  }

  const response = await fetch(API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION, {
    method: "GET",
    cache: "no-store",
    headers: {
      Accept: "application/json",
      Origin: frontendOrigin,
    },
  });

  if (!response.ok) {
    console.log("API FAILED:", await response.text());
    return <TemplateOneAboutPage />;
  }

  const data: ApiResponse = await response.json();

  // Extract the current organization from the list by matching frontend_domain
  const currentFrontendOrigin = frontendOrigin.replace(/\/$/, ""); // remove trailing slash
  const organizations = data?.data?.data ?? [];
  const currentOrg = organizations.find((org) => {
    const orgDomain = String(org?.frontend_domain ?? "").replace(/\/$/, "");
    return orgDomain === currentFrontendOrigin;
  });

  const templateId = currentOrg?.template?.id;

  const TemplateComponent =
    (templateId && TEMPLATE_MAP[templateId]) || TemplateOneAboutPage;

  return <TemplateComponent />;
}
