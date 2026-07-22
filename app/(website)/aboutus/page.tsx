import AboutUsPage from "@/template/(templatefive)/aboutus/page";
import TemplateEightAboutPage from "@/template/(templateeight)/aboutus/page";
import TemplateSevenAboutPage from "@/template/(templateseven)/aboutus/page";
import TemplateFourAboutPage from "@/template/(templatefour)/our-story/page";
import TemplateOneAboutPage from "@/template/(templateone)/tempone-about/page";
import TemplateTwoAboutPage from "../../../template/(templatetwo)/temptwo-about/page";
import TemplateNineAboutPage from "../../../template/(templateNine)/heritage/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import PublicWebsiteAboutDataLoader from "@/components/common/public/PublicWebsiteAboutDataLoader";
import { Metadata } from "next";
import { getCommonHomePageData } from "@/services/public/common-home-page.api";
import { getImageUrl } from "@/utils/getImageUrl";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getCommonHomePageData();
    // console.log("dara", data);

    const hotelName = data?.header_and_hero?.title || "";
    const description = data?.header_and_hero?.sub_title || "";
    const logoUrl = data?.header_and_hero?.logo
      ? getImageUrl(data.header_and_hero.logo)
      : "/favicon.ico";

    console.log("logoUrl resolved to:", logoUrl);

    return {
      title: `About Us | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch (err: any) {
    return {
      title: "About Us",
      icons: {
        icon: "/favicon.ico",
      },
    };
  }
}

export default async function AboutUsPageRoute() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (currentOrganization.uniqueIdentifier === "template-5") {
    return (
      <>
        <PublicWebsiteAboutDataLoader />
        <AboutUsPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-7") {
    return (
      <>
        <PublicWebsiteAboutDataLoader />
        <TemplateSevenAboutPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-8") {
    return (
      <>
        <PublicWebsiteAboutDataLoader />
        <TemplateEightAboutPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-9") {
    return (
      <>
        <PublicWebsiteAboutDataLoader />
        <TemplateNineAboutPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-4") {
    return (
      <>
        <PublicWebsiteAboutDataLoader />
        <TemplateFourAboutPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-2") {
    return (
      <>
        <PublicWebsiteAboutDataLoader />
        <TemplateTwoAboutPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-1") {
    return (
      <>
        <PublicWebsiteAboutDataLoader />
        <TemplateOneAboutPage />
      </>
    );
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">About Us</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This about us view is not configured for the active template yet.
      </p>
    </div>
  );
}