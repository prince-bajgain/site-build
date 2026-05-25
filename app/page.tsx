import { headers } from "next/headers";
import { redirect } from "next/navigation";
import API_ENDPOINTS from "@/services/api.config";
import { normalizeHostname } from "@/lib/frontend-url";
import CurrentOrganizationHydrator, {
  type CurrentOrganizationPayload,
} from "@/components/common/current-organization-hydrator";
import TempNineHome from "@/template/(templateNine)/heritage/page";
import TempFiveHome from "@/template/(templatefive)/home/page";
import TempFourHome from "@/template/(templatefour)/landing/page";
import TempOneAbout from "@/template/(templateone)/tempone-about/page";
import TempTwoAbout from "@/template/(templatetwo)/temptwo-about/page";
import TemplateFiveLayout from "@/template/(templatefive)/layout";
import TemplateFourLayout from "@/template/(templatefour)/layout";
import TemplateOneLayout from "@/template/(templateone)/layout";
import TemplateTwoLayout from "@/template/(templatetwo)/layout";
import TemplateNineLayout from "@/template/(templateNine)/layout";

const TEMPLATE_IDENTIFIER_MAP: Record<string, React.ComponentType<any>> = {
  "template-5": TempFiveHome,
  "template-4": TempFourHome,
  "template-1": TempOneAbout,
  "template-2": TempTwoAbout,
  "template-9": TempNineHome,
};

const TEMPLATE_LAYOUT_IDENTIFIER_MAP: Record<
  string,
  React.ComponentType<{ children: React.ReactNode }>
> = {
  "template-9": TemplateNineLayout,
  "template-5": TemplateFiveLayout,
  "template-4": TemplateFourLayout,
  "template-1": TemplateOneLayout,
  "template-2": TemplateTwoLayout,
};

const TEMPLATE_ID_MAP: Record<number, React.ComponentType<any>> = {
  35: TempOneAbout,
  33: TempTwoAbout,
  32: TempFiveHome,
  31: TempFourHome,
  22: TempNineHome,
};

const TEMPLATE_LAYOUT_ID_MAP: Record<
  number,
  React.ComponentType<{ children: React.ReactNode }>
> = {
  35: TemplateOneLayout,
  33: TemplateTwoLayout,
  32: TemplateFiveLayout,
  31: TemplateFourLayout,
  22: TemplateNineLayout,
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

const getFrontendLoginUrl = () =>
  new URL(
    "/login",
    process.env.NEXT_PUBLIC_FRONTEND_URL,
  ).toString();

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

// const shouldRedirectToLogin = (

//   response: Response,
//   payload?: RawOrganizationResponse | null,

  
// ) =>{

//     console.log("Current Organization Payload:", payload);
//     console.log("Current Organization Response Status:", response);

//   return response.status === 403 ||
//   (payload?.status === "error" &&
//     /No organization found for the given origin|No matching query/i.test(
//       payload?.message ?? "",

      
//     )
//   );
// };

export default async function Page() {
  const frontendLoginUrl = getFrontendLoginUrl();
  const requestHeaders = await headers();

  const rawHost =
    getHeaderValue(requestHeaders.get("x-forwarded-host")) ||
    getHeaderValue(requestHeaders.get("host"));

  const hostname = normalizeHostname(rawHost.split(":")[0]);
  const protocol = getProtocol(requestHeaders.get("x-forwarded-proto"));
  const originHeader = getHeaderValue(requestHeaders.get("origin"));
  const frontendOrigin = originHeader || `${protocol}://${hostname}`;

  if (
    hostname === "app.sajilows.com" ||
    hostname === "localhost" ||
    hostname === "127.0.0.1"
  ) {
    redirect("/login");
  }

  let ResolvedTemplateComponent: React.ComponentType<any> = TempOneAbout;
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
    const payload = (await response.json()) as RawOrganizationResponse;

    if (response.status === 400 || response.status === 403) {
      redirect(frontendLoginUrl);
    
    }

    
    if (response.ok) {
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
  } catch (error) {
    console.error("Error fetching current organization:", error);
    redirect(frontendLoginUrl);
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
