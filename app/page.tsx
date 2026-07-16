import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ComponentType, ReactNode } from "react";
import API_ENDPOINTS from "@/services/api.config";
import { normalizeHostname } from "@/lib/frontend-url";
import CurrentOrganizationHydrator, {
  type CurrentOrganizationPayload,
} from "@/components/common/current-organization-hydrator";
import VisitTracker from "@/components/common/visit-tracker";
import TempNineHome from "@/template/(templateNine)/landing/page";
import TempFiveHome from "@/template/(templatefive)/home/page";
import TempFourHome from "@/template/(templatefour)/landing/page";
import TempOneHome from "@/template/(templateone)/templateone-home/page";
import TempEightHome from "@/template/(templateeight)/home/page";
import TempSevenHome from "@/template/(templateseven)/home/page";
import TempTwoHome from "@/template/(templatetwo)/temptwo-home/page";
import TemplateFiveLayout from "@/template/(templatefive)/layout";
import TemplateFourLayout from "@/template/(templatefour)/layout";
import TemplateOneLayout from "@/template/(templateone)/layout";
import TemplateTwoLayout from "@/template/(templatetwo)/layout";
import TemplateNineLayout from "@/template/(templateNine)/layout";
import ThemeWrapper from "@/components/client/ThemeWrapper";
import TemplateEightLayout from "@/template/(templateeight)/layout";
import TemplateSevenLayout from "@/template/(templateseven)/layout";  

import { getCommonHomePageData } from "@/services/public/common-home-page.api";
import type { Metadata } from "next";


const TEMPLATE_IDENTIFIER_MAP: Record<string, ComponentType<any>> = {
  "template-5": TempFiveHome,
  "template-4": TempFourHome,
  "template-1": TempOneHome,
  "template-2": TempTwoHome,
  "template-9": TempNineHome,
  "template-8": TempEightHome,
  "template-7": TempSevenHome,
};

const TEMPLATE_LAYOUT_IDENTIFIER_MAP: Record<
  string,
  ComponentType<{ children: ReactNode }>
> = {
  "template-9": TemplateNineLayout,
  "template-5": TemplateFiveLayout,
  "template-4": TemplateFourLayout,
  "template-1": TemplateOneLayout,
  "template-2": TemplateTwoLayout,
  "template-8": TemplateEightLayout,
  "template-7": TemplateSevenLayout,
};

const TEMPLATE_ID_MAP: Record<number, ComponentType<any>> = {
  4: TempOneHome,
  21: TempTwoHome,
  6: TempFiveHome,
  5: TempFourHome,
  22: TempNineHome,
  23: TempEightHome,
  24: TempSevenHome,
};

const TEMPLATE_LAYOUT_ID_MAP: Record<
  number,
  ComponentType<{ children: ReactNode }>
> = {
  4: TemplateOneLayout,
  21: TemplateTwoLayout,
  6: TemplateFiveLayout,
  5: TemplateFourLayout,
  22: TemplateNineLayout,
  23: TemplateEightLayout,
  24: TemplateSevenLayout,
};

type RawOrganizationResponse = {
  status?: string;
  message?: string;
  data?: {
    organization?: {
      id?: number;
      template?: {
        id?: number;
        unique_identifier?: string | null;
      };
      frontend_domain?: string | null;
      domain?: { domain?: string | null };
    };
    domain?: { domain?: string | null };
    data?: Array<{
      organization?: {
        id?: number;
        template?: {
          id?: number;
          unique_identifier?: string | null;
        };
        frontend_domain?: string | null;
        domain?: { domain?: string | null };
      };
    }>;
  };
};

type OrganizationData = {
  organization?: {
    id?: number;
    template?: {
      id?: number;
      unique_identifier?: string | null;
    };
    frontend_domain?: string | null;
    domain?: { domain?: string | null };
  };
  domain?: { domain?: string | null };
  data?: Array<{
    organization?: {
      id?: number;
      template?: {
        id?: number;
        unique_identifier?: string | null;
      };
      frontend_domain?: string | null;
      domain?: { domain?: string | null };
    };
  }>;
  theme: {
    primary_color: string;
    secondary_color: string;
    accent_color: string;
    background_color: string;
    foreground_color: string;
  } | null;
};

const getHeaderValue = (value: string | null) =>
  (value || "").split(",")[0]?.trim() || "";

const getProtocol = (value: string | null) => {
  const raw = getHeaderValue(value).toLowerCase();
  return raw === "https" ? "https" : "http";
};

const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "::1"]);

const APP_HOSTNAMES = new Set([
  "app.sajilows.com",
  "localhost",
  "127.0.0.1",
  'sajilows-app.hamroyouthit.com',
]);

const getFrontendLoginUrl = (origin: string, hostname: string) =>
  new URL(
    "/login",
    LOCAL_HOSTNAMES.has(hostname)
      ? origin
      : hostname === "sajilows-app.hamroyouthit.com" ?  "https://sajilows-app.hamroyouthit.com" : process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000",
  ).toString();

// may be needed conditioning here

const getAppRootUrl = () =>
  process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000";

const resolveCurrentOrganization = (
  raw: RawOrganizationResponse,
): CurrentOrganizationPayload => {
  const payload = (raw?.data ?? raw) as OrganizationData;
  const organization =
    payload?.organization ??
    (Array.isArray(payload?.data) ? payload.data[0]?.organization : null) ??
    null;

  const domain =
    String(payload?.domain?.domain ?? payload?.domain ?? "") ||
    String(organization?.domain?.domain ?? organization?.domain ?? "");

  const template = organization?.template ?? {};
  const theme = payload?.theme;

  return {
    uniqueIdentifier:
      typeof template?.unique_identifier === "string"
        ? template.unique_identifier
        : null,
    templateId: typeof template?.id === "number" ? template.id : null,
    frontendDomain:
      typeof organization?.frontend_domain === "string"
        ? organization.frontend_domain
        : null,
    organizationId:
      typeof organization?.id === "number" ? organization.id : null,
    domain: domain || null,
    theme: theme,
  };
};

//metadata of homepage
export async function generateMetadata(): Promise<Metadata> {
  try {
    console.log("1. generateMetadata started");

    const data = await getCommonHomePageData();

    console.log("2. getCommonHomePageData succeeded", data);

    return {
      title: data?.header_and_hero?.title ?? "",
      description: data?.header_and_hero?.sub_title ?? "",
      icons: {
        icon: data?.header_and_hero?.logo || "",
      },
    };
  } catch (error) {
    console.error("generateMetadata failed:", error);

    return {
      title: "Sajilows",
      description: "",
    };
  }
}


export default async function Page() {
  const requestHeaders = await headers();

  const rawHost =
    getHeaderValue(requestHeaders.get("x-forwarded-host")) ||
    getHeaderValue(requestHeaders.get("host"));

  const hostname = normalizeHostname(rawHost.split(":")[0]);
  const protocol = getProtocol(requestHeaders.get("x-forwarded-proto"));
  const originHeader = getHeaderValue(requestHeaders.get("origin"));
  const frontendOrigin = originHeader || `${protocol}://${rawHost}`;
  const frontendLoginUrl = getFrontendLoginUrl(frontendOrigin, hostname);

  console.log("frontendOrigin",frontendOrigin)
  console.log("frotnendLoginUrl",frontendLoginUrl)

  // ✅ app.sajilows.com — redirect immediately, no API call
  if (APP_HOSTNAMES.has(hostname)) {
    redirect(frontendLoginUrl);
  }


  console.log("Hello I am going to templates side.")

  // ✅ Only subdomain sites reach below this line
  let ResolvedTemplateComponent: ComponentType<any> = TempOneHome;
  let ResolvedTemplateLayout: ComponentType<{ children: ReactNode }> =
    TemplateTwoLayout;
  let currentOrganization: CurrentOrganizationPayload = {
    uniqueIdentifier: null,
    templateId: null,
    frontendDomain: null,
    organizationId: null,
    domain: null,
    theme: null,
  };

  try {
    const response = await fetch(API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION, {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        Origin: frontendOrigin,
      },
    });

    const payload = (await response.json()) as RawOrganizationResponse;

    if (response.status === 400 || response.status === 403) {
      // ✅ Redirect to app.sajilows.com if domain not recognized
      redirect(getAppRootUrl());
    }

    if (response.ok) {
      currentOrganization = resolveCurrentOrganization(payload);

      // ✅ If org couldn't be resolved, redirect to app.sajilows.com
      if (!currentOrganization.organizationId) {
        redirect(getAppRootUrl());
      }

      if (
        currentOrganization.uniqueIdentifier &&
        currentOrganization.uniqueIdentifier in TEMPLATE_IDENTIFIER_MAP
      ) {
        ResolvedTemplateComponent =
          TEMPLATE_IDENTIFIER_MAP[currentOrganization.uniqueIdentifier];
        ResolvedTemplateLayout =
          TEMPLATE_LAYOUT_IDENTIFIER_MAP[currentOrganization.uniqueIdentifier];
      } else if (
        currentOrganization.templateId &&
        currentOrganization.templateId in TEMPLATE_ID_MAP
      ) {
        ResolvedTemplateComponent =
          TEMPLATE_ID_MAP[currentOrganization.templateId];
        ResolvedTemplateLayout =
          TEMPLATE_LAYOUT_ID_MAP[currentOrganization.templateId];
      }
    }
  } catch (error) {
    redirect(getAppRootUrl());
  }

  return (
    <ThemeWrapper theme={currentOrganization.theme}>
      <CurrentOrganizationHydrator organization={currentOrganization} />
      <VisitTracker />
      <ResolvedTemplateLayout>
        <ResolvedTemplateComponent />
      </ResolvedTemplateLayout>
    </ThemeWrapper>
  );
}