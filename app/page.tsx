import { headers } from "next/headers";
import { redirect } from "next/navigation";
import TemplateOneAboutPage from "./(templateone)/tempone-about/page";
import TemplateTwoAboutPage from "./(templatetwo)/temptwo-about/page";
import TempFiveHomePage from "./(templatefive)/home/page";
import TempFourHomePage from "./(templatefour)/tempfour-home/page";
import { LOCAL_HOSTS } from "@/constants/local-hosts";
import API_ENDPOINTS from "@/services/api.config";

const TEMPLATE_MAP: Record<number, any> = {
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
    organization?: {
      template?: {
        id?: number;
      };
    };
  };
};

export default async function Page() {
  const requestHeaders = await headers();

  const rawHost = requestHeaders.get("host") || "";
  const hostname = rawHost.split(":")[0];
  const protocol = requestHeaders.get("x-forwarded-proto") || "http";
  const frontendOrigin = requestHeaders.get("origin") || `${protocol}://${rawHost}`;

  if (LOCAL_HOSTS.has(hostname)) {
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

  const templateId = data?.data?.organization?.template?.id;

  const TemplateComponent =
    (templateId && TEMPLATE_MAP[templateId]) || TemplateOneAboutPage;

  return <TemplateComponent />;
}
