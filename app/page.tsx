import { headers } from "next/headers";
import { redirect } from "next/navigation";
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

    console.log("HOSTNAME:", hostname);
  } catch (err) {
    console.log("HEADER ERROR:", err);
  }

  // ✅ AUTH DOMAIN REDIRECT (SAFE)
  if (
    hostname === "app.sajilows.com" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1"
  ) {
    console.log("REDIRECT → LOGIN");
    redirect("/login");
  }

  // ✅ DEFAULT TEMPLATE (SAFE FALLBACK)
  let ResolvedTemplateComponent: React.ComponentType =
    (await import("./(templateone)/tempone-about/page")).default;

  try {
    const response = await fetch(
      API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION,
      {
        method: "GET",
        cache: "no-store",
        headers: {
          Accept: "application/json",
          Origin: frontendOrigin,
        },
      }
    );

    console.log("API STATUS:", response.status);

    if (!response.ok) {
      console.log("API FAILED → USING DEFAULT TEMPLATE");
      return <ResolvedTemplateComponent />;
    }

    const data: ApiResponse = await response.json();
    const organizations = data?.data?.data ?? [];

    console.log("ORGS COUNT:", organizations.length);

    const currentOrg = organizations.find((org) => {
      const orgDomain = cleanHostname(org?.frontend_domain || "");
      return orgDomain === hostname;
    });

    if (!currentOrg) {
      console.log("NO ORG MATCH → USING DEFAULT TEMPLATE");
      return <ResolvedTemplateComponent />;
    }

    const templateId = currentOrg.template?.id;

    if (!templateId || !TEMPLATE_MAP[templateId]) {
      console.log("NO TEMPLATE FOUND → USING DEFAULT");
      return <ResolvedTemplateComponent />;
    }

    const templateModule = await TEMPLATE_MAP[templateId]();
    return <templateModule.default />;
  } catch (err) {
    console.log("FATAL ERROR:", err);

    // ✅ NEVER crash → always return something
    return <ResolvedTemplateComponent />;
  }
}