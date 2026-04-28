import { headers } from "next/headers";
import { redirect } from "next/navigation";
import TemplateOneAboutPage from "./(templateone)/tempone-about/page";
import TemplateTwoAboutPage from "./(templatetwo)/temptwo-about/page";
import { LOCAL_HOSTS } from "@/constants/local-hosts";
import API_ENDPOINTS from "@/services/api.config";

const TEMPLATE_COMPONENTS_BY_ID: Record<number, typeof TemplateOneAboutPage> = {
  27: TemplateOneAboutPage,
  28: TemplateTwoAboutPage,
  29: TemplateOneAboutPage,
  30: TemplateTwoAboutPage,
};

const TEMPLATE_COMPONENTS_BY_SLUG: Record<string, typeof TemplateOneAboutPage> = {
  hotel: TemplateOneAboutPage,
  "template-hotel": TemplateTwoAboutPage,
};

type CurrentOrganizationResponse = {
  data?: {
    client?: {
      template?: {
        id?: number;
        slug?: string;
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

const getTemplateForHost = async (host: string, protocol: string) => {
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
    const template = payload?.data?.client?.template;

    if (!template) return null;

    return {
      id: typeof template.id === "number" ? template.id : null,
      slug: typeof template.slug === "string" ? template.slug : null,
    };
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

  const template = await getTemplateForHost(host, protocol);

  const resolvedTemplateById =
    template?.id !== null && template?.id !== undefined
      ? TEMPLATE_COMPONENTS_BY_ID[template.id]
      : undefined;

  const resolvedTemplateBySlug =
    template?.slug ? TEMPLATE_COMPONENTS_BY_SLUG[template.slug] : undefined;

  const TemplateComponent =
    resolvedTemplateById || resolvedTemplateBySlug || TemplateOneAboutPage;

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