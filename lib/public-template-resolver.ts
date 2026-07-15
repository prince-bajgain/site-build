import { headers } from "next/headers";
import API_ENDPOINTS from "@/services/api.config";
import { normalizeHostname } from "@/lib/frontend-url";
import type { CurrentOrganizationPayload } from "@/components/common/current-organization-hydrator";

import TempFiveHome from "@/template/(templatefive)/home/page";
import TempFourHome from "@/template/(templatefour)/landing/page";
import TempOneHome from "@/template/(templateone)/templateone-home/page";
import TempTwoHome from "@/template/(templatetwo)/temptwo-home/page";
import TemplateFiveLayout from "@/template/(templatefive)/layout";
import TemplateFourLayout from "@/template/(templatefour)/layout";
import TemplateOneLayout from "@/template/(templateone)/layout";
import TemplateTwoLayout from "@/template/(templatetwo)/layout";
import TemplateNineLayout from "@/template/(templateNine)/layout";
import TempNineHome from "@/template/(templateNine)/heritage/page";
import TemplateEightLayout from "@/template/(templateeight)/layout";
import TempEightHome from "@/template/(templateeight)/home/page";
import TempSevenHome from "@/template/(templateseven)/home/page";
import TemplateSevenLayout from "@/template/(templateseven)/layout";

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

type TemplateLayoutComponent = React.ComponentType<{
  children: React.ReactNode;
}>;

type TemplatePageComponent = React.ComponentType<any>;

const getHeaderValue = (value: string | null) =>
  (value || "").split(",")[0]?.trim() || "";

const getProtocol = (value: string | null) => {
  const raw = getHeaderValue(value).toLowerCase();
  return raw === "https" ? "https" : "http";
};

const resolveCurrentOrganization = (
  raw: RawOrganizationResponse,
): CurrentOrganizationPayload => {
  const payload = (raw?.data ?? raw) as any;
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

const TEMPLATE_LAYOUT_IDENTIFIER_MAP: Record<string, TemplateLayoutComponent> = {
  "template-5": TemplateFiveLayout,
  "template-4": TemplateFourLayout,
  "template-1": TemplateOneLayout,
  "template-2": TemplateTwoLayout,
  "template-9": TemplateNineLayout,
  "template-8": TemplateEightLayout,
  "template-7": TemplateSevenLayout,
};

const TEMPLATE_LAYOUT_ID_MAP: Record<number, TemplateLayoutComponent> = {
  4: TemplateOneLayout,
  21: TemplateTwoLayout,
  6: TemplateFiveLayout,
  5: TemplateFourLayout,
  22: TemplateNineLayout,
  23: TemplateEightLayout,
  24: TemplateSevenLayout,
};

const TEMPLATE_ABOUT_IDENTIFIER_MAP: Record<string, TemplatePageComponent> = {
  "template-5": TempFiveHome,
  "template-4": TempFourHome,
  "template-1": TempOneHome,
  "template-2": TempTwoHome,
  "template-9": TempNineHome,
  "template-8": TempEightHome,
  "template-7": TempSevenHome,
};

const TEMPLATE_ABOUT_ID_MAP: Record<number, TemplatePageComponent> = {
  4: TempOneHome,
  21: TempTwoHome,
  6: TempFiveHome,
  5: TempFourHome,
  22: TempNineHome,
  23: TempEightHome,
  24: TempSevenHome,
};

export const    getPublicTemplateContext = async () => {
  const requestHeaders = await headers();

  const rawHost =
    getHeaderValue(requestHeaders.get("x-forwarded-host")) ||
    getHeaderValue(requestHeaders.get("host"));

  const hostname = normalizeHostname(rawHost.split(":")[0]);
  const protocol = getProtocol(requestHeaders.get("x-forwarded-proto"));
  const originHeader = getHeaderValue(requestHeaders.get("origin"));
  const frontendOrigin = originHeader || `${protocol}://${hostname}`;

  let currentOrganization: CurrentOrganizationPayload = {
    uniqueIdentifier: null,
    templateId: null,
    frontendDomain: null,
    organizationId: null,
    domain: null,
    theme: null,
  };

  let TemplateLayout: TemplateLayoutComponent = TemplateOneLayout;
  let TemplateHomePage: TemplatePageComponent = TempOneHome;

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

    if (response.ok) {
      currentOrganization = resolveCurrentOrganization(payload);

      if (
        currentOrganization.uniqueIdentifier &&
        currentOrganization.uniqueIdentifier in TEMPLATE_LAYOUT_IDENTIFIER_MAP
      ) {
        TemplateLayout =
          TEMPLATE_LAYOUT_IDENTIFIER_MAP[currentOrganization.uniqueIdentifier];
        TemplateHomePage =
          TEMPLATE_ABOUT_IDENTIFIER_MAP[currentOrganization.uniqueIdentifier];
      } else if (
        currentOrganization.templateId &&
        currentOrganization.templateId in TEMPLATE_LAYOUT_ID_MAP
      ) {
        TemplateLayout = TEMPLATE_LAYOUT_ID_MAP[currentOrganization.templateId];
        TemplateHomePage = TEMPLATE_ABOUT_ID_MAP[currentOrganization.templateId];
      }
    }
  } catch {
    TemplateLayout = TemplateOneLayout;
    TemplateHomePage = TempOneHome;
  }

  return {
    currentOrganization,
    TemplateLayout,
    TemplateHomePage,
  };
};