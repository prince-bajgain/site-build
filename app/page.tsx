import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  isAuthFrontendHostname,
  normalizeHostname,
} from "@/lib/frontend-url";
import API_ENDPOINTS from "@/services/api.config";

type TemplateLoader = () => Promise<{ default: React.ComponentType<any> }>;

const TEMPLATE_MAP: Record<number, TemplateLoader> = {
  35: () => import("./(templateone)/tempone-about/page"),
  33: () => import("./(templatetwo)/temptwo-about/page"),
  32: () => import("./(templatefive)/home/page"),
  31: () => import("./(templatefour)/tempfour-home/page"),
  30: () => import("./(templatefive)/home/page"),
  29: () => import("./(templatefour)/tempfour-home/page"),
  27: () => import("./(templateone)/tempone-about/page"),
  28: () => import("./(templatetwo)/temptwo-about/page"),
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

  let ResolvedTemplateComponent: React.ComponentType = (
    await import("./(templateone)/tempone-about/page")
  ).default;
  let templateLoader: TemplateLoader | null = null;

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
        templateLoader = TEMPLATE_MAP[templateId];
      }
    }
  } catch {
    // Keep default template fallback when tenant lookup fails.
  }

  if (templateLoader) {
    const templateModule = await templateLoader();
    ResolvedTemplateComponent = templateModule.default;
  }

  return <ResolvedTemplateComponent />;
}
