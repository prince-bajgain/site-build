import { headers } from "next/headers";
import API_ENDPOINTS from "@/services/api.config";
import { normalizeHostname } from "@/lib/frontend-url";
import TemplateOneLayout from "@/template/(templateone)/layout";
import TemplateTwoLayout from "@/template/(templatetwo)/layout";
import TempFourRooms from "@/template/(templatefour)/suites/page";
import TemplateFiveLayout from "@/template/(templatefive)/layout";
import TemplateFourLayout from "@/template/(templatefour)/layout";
import TempOneRooms from "@/template/(templateone)/tempone-rooms/page";
import TempTwoRooms from "@/template/(templatetwo)/temptwo-about/page";
import TempFiveRooms from "@/template/(templatefive)/roomsandsuites/page";
import CurrentOrganizationHydrator, {
  type CurrentOrganizationPayload,
} from "@/components/common/current-organization-hydrator";

const TEMPLATE_IDENTIFIER_MAP: Record<string, React.ComponentType<any>> = {
  "template-5": TempFiveRooms,
  "template-4": TempFourRooms,
  "template-1": TempOneRooms, 
  "template-2": TempTwoRooms,
};

const TEMPLATE_LAYOUT_IDENTIFIER_MAP: Record<
  string,
  React.ComponentType<{ children: React.ReactNode }>
> = {
  "template-5": TemplateFiveLayout,
  "template-4": TemplateFourLayout,
  "template-1": TemplateOneLayout,
  "template-2": TemplateTwoLayout,
};

const TEMPLATE_LAYOUT_ID_MAP: Record<
  number,
  React.ComponentType<{ children: React.ReactNode }>
> = {
  35: TemplateOneLayout,
  33: TemplateTwoLayout,
  32: TemplateFiveLayout,
  31: TemplateFourLayout,
  30: TemplateFiveLayout,
  29: TemplateFourLayout,
  27: TemplateOneLayout,
  28: TemplateTwoLayout,
  26: TemplateOneLayout,
  24: TemplateTwoLayout,
  25: TemplateFiveLayout,
  23: TemplateFourLayout,
  36: TemplateFiveLayout,
  37: TemplateFourLayout,
  38: TemplateOneLayout,
  39: TemplateTwoLayout,
  40: TemplateFiveLayout,
};

const TEMPLATE_ID_MAP: Record<number, React.ComponentType<any>> = {
  35: TempOneRooms,
  33: TempTwoRooms,
  32: TempFiveRooms,
  31: TempFourRooms,
  30: TempFiveRooms,
  29: TempFourRooms,
  27: TempOneRooms,
  28: TempTwoRooms,
  26: TempOneRooms,
  24: TempTwoRooms,
  25: TempFiveRooms,
  23: TempFourRooms,
  36: TempFiveRooms,
  37: TempFourRooms,
  38: TempOneRooms,
  39: TempTwoRooms,
  40: TempFiveRooms,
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
};

const getHeaderValue = (value: string | null) =>
  (value || "").split(",")[0]?.trim() || "";

const getProtocol = (value: string | null) => {
  const raw = getHeaderValue(value).toLowerCase();
  return raw === "https" ? "https" : "http";
};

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
  };
};

export default async function RoomsPage() {
  const requestHeaders = await headers();

  const rawHost =
    getHeaderValue(requestHeaders.get("x-forwarded-host")) ||
    getHeaderValue(requestHeaders.get("host"));

  const hostname = normalizeHostname(rawHost.split(":")[0]);
  const protocol = getProtocol(requestHeaders.get("x-forwarded-proto"));
  const originHeader = getHeaderValue(requestHeaders.get("origin"));
  const frontendOrigin = originHeader || `${protocol}://${hostname}`;

  let ResolvedTemplateComponent: React.ComponentType<any> = TempOneRooms;
  let ResolvedTemplateLayout: React.ComponentType<{
    children: React.ReactNode;
  }> = TemplateOneLayout;
  let currentOrganization: CurrentOrganizationPayload = {
    uniqueIdentifier: null,
    templateId: null,
    frontendDomain: null,
    organizationId: null,
    domain: null,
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

    if (response.ok) {
      const payload = (await response.json()) as RawOrganizationResponse;
      currentOrganization = resolveCurrentOrganization(payload);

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
  } catch {
    // Keep default template fallback when tenant lookup fails.
  }

  return (
    <>
      <CurrentOrganizationHydrator organization={currentOrganization} />
      <ResolvedTemplateLayout>
        <ResolvedTemplateComponent />
      </ResolvedTemplateLayout>
    </>
  );
}
