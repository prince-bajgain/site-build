import { headers } from "next/headers";
import { redirect } from "next/navigation";
import TemplateOneLandingPage from "./(templateone)/landingpageone/page";
import TemplateTwoLandingPage from "./(templatetwo)/landingpagetwo/page";
import { LOCAL_HOSTS } from "@/constants/local-hosts";
import API_ENDPOINTS from "@/services/api.config";

const TEMPLATE_COMPONENTS: Record<number, typeof TemplateOneLandingPage> = {
  27: TemplateOneLandingPage,
  28: TemplateTwoLandingPage,
};

type CurrentOrganizationResponse = {
  data?: {
    client?: {
      template?: {
        id?: number;
      } | null;
    };
  };
};

const getHostname = (host: string) => {
  try {
    return new URL(`http://${host}`).hostname;
  } catch {
    return host.split(":")[0];
  }
};

const getTemplateIdForHost = async (host: string, protocol: string) => {
  try {
    const response = await fetch(API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION, {
      cache: "no-store",
      headers: {
        "X-Frontend-Origin": `${protocol}://${host}`,
        "X-Frontend-Host": host,
      },
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as CurrentOrganizationResponse;
    const templateId = payload?.data?.client?.template?.id;

    return typeof templateId === "number" ? templateId : null;
  } catch {
    return null;
  }
};

export default async function Page() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") || "localhost";
  const protocol = requestHeaders.get("x-forwarded-proto") || "http";
  const hostname = getHostname(host);

  if (LOCAL_HOSTS.has(hostname)) {
    redirect("/login");
  }

  const templateId = await getTemplateIdForHost(host, protocol);
  const TemplateComponent =
    (templateId && TEMPLATE_COMPONENTS[templateId]) || TemplateOneLandingPage;

  return <TemplateComponent />;
}


// import AuthRedirect from "@/utils/authRedirect";

// export default function Page() {
//   return (
//     <>
//       <AuthRedirect />
//     </>
//   );
// }