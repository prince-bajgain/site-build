import { headers } from "next/headers";
import { redirect } from "next/navigation";
import API_ENDPOINTS from "@/services/api.config";

export const dynamic = "force-dynamic"; // FIX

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
      template?: { id?: number };
      frontend_domain?: string;
    }>;
  };
};

// ✅ SAFE hostname extractor
const cleanHostname = (value: string) => {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return value
      .replace(/^https?:\/\//, "")
      .replace(/\/$/, "")
      .split("/")[0]
      .replace(/^www\./, "");
  }
};

export default async function Page() {
  let hostname = "";
  let frontendOrigin = "";

  // HEADER LOGIC
  try {
    const h = await headers();

    const rawHost =
      h.get("x-forwarded-host") ||
      h.get("host") ||
      "";

    hostname = rawHost.split(":")[0];

    const protocol =
      h.get("x-forwarded-proto") === "https" ? "https" : "http";

    frontendOrigin = `${protocol}://${hostname}`;
  } catch (err) {
    console.log("HEADER ERROR:", err);
  }

  // AUTH DOMAIN REDIRECT
  if (
    hostname === "app.sajilows.com" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1"
  ) {
    redirect("/login");
  }

  // DEFAULT TEMPLATE
  const DefaultTemplateComponent =
    (await import("./(templateone)/tempone-about/page")).default;

  let Component: React.ComponentType = DefaultTemplateComponent;

  // API LOGIC
  try {
    const response = await fetch(
      API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION,
      {
        method: "GET",
        cache: "no-store", // dynamic fetch
        headers: {
          Accept: "application/json",
          Origin: frontendOrigin,
        },
      }
    );

    if (response.ok) {
      const data: ApiResponse = await response.json();
      const organizations = data?.data?.data ?? [];

      const currentOrg = organizations.find((org) => {
        const orgDomain = cleanHostname(org?.frontend_domain || "");
        return orgDomain === hostname;
      });

      if (currentOrg) {
        const templateId = currentOrg.template?.id;

        if (templateId && TEMPLATE_MAP[templateId]) {
          const templateModule = await TEMPLATE_MAP[templateId]();
          Component = templateModule.default;
        }
      }
    }
  } catch (err) {
    console.log("FATAL ERROR:", err);
  }

  // ALWAYS RETURN
  return <Component />;
}