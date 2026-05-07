import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  normalizeHostname,
} from "@/lib/frontend-url";
import API_ENDPOINTS from "@/services/api.config";

import TempOneAbout from "./(templateone)/tempone-about/page";
import TempTwoAbout from "./(templatetwo)/temptwo-about/page";
import TempFiveHome from "./(templatefive)/home/page";
import TempFourHome from "./(templatefour)/tempfour-home/page";

const TEMPLATE_MAP: Record<number, React.ComponentType<any>> = {
  35: TempOneAbout,
  33: TempTwoAbout,
  32: TempFiveHome,
  31: TempFourHome,
  30: TempFiveHome,
  29: TempFourHome,
  27: TempOneAbout,
  28: TempTwoAbout,
  26: TempOneAbout,
  24: TempTwoAbout,
  25: TempFiveHome,
  23: TempFourHome,
  36: TempFiveHome,
  37: TempFourHome,
  38: TempOneAbout,
  39: TempTwoAbout,
  40: TempFiveHome,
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

const getHostnameFromUrl = (value: string) => {
  try {
    return normalizeHostname(new URL(value).hostname);
  } catch {
    return normalizeHostname(value.replace(/\/$/, ""));
  }
};

const getHeaderValue = (value: string | null) =>
  (value || "").split(",")[0]?.trim() || "";

const getProtocol = (value: string | null) => {
  const raw = getHeaderValue(value).toLowerCase();
  return raw === "https" ? "https" : "http";
};

export default async function Page() {
  const requestHeaders = await headers();


  const rawHost =
    getHeaderValue(requestHeaders.get("x-forwarded-host")) ||
    getHeaderValue(requestHeaders.get("host"));
  
  console.log("RAW HOST:", rawHost);
  const hostname = normalizeHostname(rawHost.split(":")[0]);
  const protocol = getProtocol(requestHeaders.get("x-forwarded-proto"));
  const originHeader = getHeaderValue(requestHeaders.get("origin"));
  const frontendOrigin = originHeader || `${protocol}://${hostname}`;

  if (
    hostname === "app.sajilows.com" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1"
  ) {
    console.log("REDIRECT TRIGGERED");
    redirect("/login");
  }

  let ResolvedTemplateComponent: React.ComponentType<any> = TempOneAbout;

  try {
    const response = await fetch(API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        Origin: frontendOrigin,
      },
    });

    if (response.ok) {
      const data: ApiResponse = await response.json();
      const organizations = data?.data?.data ?? [];
      const currentOrg = organizations.find((org) => {
        const orgDomain = String(org?.frontend_domain ?? "");
        return getHostnameFromUrl(orgDomain) === hostname;
      });

      const templateId = currentOrg?.template?.id;
      if (templateId && templateId in TEMPLATE_MAP) {
        ResolvedTemplateComponent = TEMPLATE_MAP[templateId];
      }
    }
  } catch {
    // Keep default template fallback when tenant lookup fails.
  }

  return <ResolvedTemplateComponent />;
}
