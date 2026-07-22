import TemplateFiveTermsPage from "@/template/(templatefive)/privacy/page";
import TemplateFourPrivacyPage from "@/template/(templatefour)/privacy/page";
import TemplateNinePrivacyPage from "@/template/(templateNine)/confidential/page";
import TemplateTwoPrivacyPage from "@/template/(templatetwo)/temptwo-privacy/page";
import TemplateOnePrivacyPage from "@/template/(templateone)/tempone-privacy/page";
import TemplateEightPrivacyPage from "@/template/(templateeight)/privacy-policy/page";
import TemplateSevenPrivacyPage from "@/template/(templateseven)/privacy-policy/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import { PublicWebsitePrivacyPolicyDataLoader } from "@/components/common/public/PublicWebsitePrivacyPolicyDataLoader";
import { getCommonHomePageData } from "@/services/public/common-home-page.api";
import { Metadata } from "next";
import { getImageUrl } from "@/utils/getImageUrl";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getCommonHomePageData();
    const hotelName = data?.header_and_hero?.title || "";
    const description = data?.header_and_hero?.sub_title || "";
    const logoUrl = data?.header_and_hero?.logo
      ? getImageUrl(data.header_and_hero.logo)
      : "/favicon.ico";

    return {
      title: `Privacy Policy | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Privacy Policy" };
  }
}

export default async function PrivacyPolicyRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-7"
  ) {
    return (
      <>
        <PublicWebsitePrivacyPolicyDataLoader />
        <TemplateSevenPrivacyPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-5"
  ) {
    return (
      <>
        <PublicWebsitePrivacyPolicyDataLoader />
        <TemplateFiveTermsPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4"
  ) {
    return (
      <>
        <PublicWebsitePrivacyPolicyDataLoader />
        <TemplateFourPrivacyPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9"
  ) {
    return (
      <>
        <PublicWebsitePrivacyPolicyDataLoader />
        <TemplateNinePrivacyPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2"
  ) {
    return (
      <>
        <PublicWebsitePrivacyPolicyDataLoader />
        <TemplateTwoPrivacyPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1"
  ) {
    return (
      <>
        <PublicWebsitePrivacyPolicyDataLoader />
        <TemplateOnePrivacyPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-8"
  ) {
    return (
      <>
        <PublicWebsitePrivacyPolicyDataLoader />
        <TemplateEightPrivacyPage />
      </>
    );
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Privacy Policy</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This section is not configured for the active template yet.
      </p>
    </div>
  );
}
