import TemplateFiveTermsPage from "@/template/(templatefive)/terms&conditions/page";
import TemplateFourTermsPage from "@/template/(templatefour)/terms/page";
import TemplateNineTermsPage from "@/template/(templateNine)/our-promise/page";
import TemplateTwoTermsPage from "@/template/(templatetwo)/temptwo-terms/page";
import TemplateOneTermsPage from "@/template/(templateone)/tempone-terms&conditions/page";
import TemplateEightTermsPage from "@/template/(templateeight)/terms-conditions/page";
import TemplateSevenTermsPage from "@/template/(templateseven)/terms-conditions/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import { PublicWebsiteTermsConditionsDataLoader } from "@/components/common/public/PublicWebsiteTermsConditionsLoader";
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
      title: `Terms & Conditions | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Terms & Conditions" };
  }
}

export default async function TermsRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-7"
  ) {
    return (
      <>
        <PublicWebsiteTermsConditionsDataLoader />
        <TemplateSevenTermsPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-5"
  ) {
    return (
      <>
        <PublicWebsiteTermsConditionsDataLoader />
        <TemplateFiveTermsPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4"
  ) {
    return (
      <>
        <PublicWebsiteTermsConditionsDataLoader />
        <TemplateFourTermsPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9"
  ) {
    return (
      <>
        <PublicWebsiteTermsConditionsDataLoader />
        <TemplateNineTermsPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2"
  ) {
    return (
      <>
        <PublicWebsiteTermsConditionsDataLoader />
        <TemplateTwoTermsPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1"
  ) {
    return (
      <>
        <PublicWebsiteTermsConditionsDataLoader />
        <TemplateOneTermsPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-8"
  ) {
    return (
      <>
        <PublicWebsiteTermsConditionsDataLoader />
        <TemplateEightTermsPage />
      </>
    );
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Terms & Conditions</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This section is not configured for the active template yet.
      </p>
    </div>
  );
}
