import TemplateFourContactPage from "@/template/(templatefour)/contact-us/page";
import TemplateOneContactPage from "@/template/(templateone)/tempone-contact/page";
import TemplateNineContactPage from "@/template/(templateNine)/find-us/page";
import TemplateFiveContactPage from "@/template/(templatefive)/contactus/page";
import TemplateTwoContactPage from "@/template/(templatetwo)/temptwo-contact/page";
import TempEightContactPage from "@/template/(templateeight)/contact/page";
import TempSevenContactPage from "@/template/(templateseven)/contact/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import PublicWebsiteContactDataLoader from "@/components/common/public/PublicWebsiteContactDataLoader";
import { Metadata } from "next";
import { getCommonHomePageData } from "@/services/public/common-home-page.api";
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
      title: `Contact Us | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Contact Us" };
  }
}

export default async function ContactPageRoute() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (currentOrganization.uniqueIdentifier === "template-8") {
    return <TempEightContactPage />;
  }

  if (currentOrganization.uniqueIdentifier === "template-7") {
    return <TempSevenContactPage />;
  }


  if (currentOrganization.uniqueIdentifier === "template-5") {
    return (
      <>
        <PublicWebsiteContactDataLoader />
        <TemplateFiveContactPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-9") {
    return (
      <>
        <PublicWebsiteContactDataLoader />
        <TemplateNineContactPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-2") {
    return (
      <>
        <PublicWebsiteContactDataLoader />
        <TemplateTwoContactPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-4") {
    return (
      <>
        <PublicWebsiteContactDataLoader />
        <TemplateFourContactPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-1") {
    return (
      <>
        <PublicWebsiteContactDataLoader />
        <TemplateOneContactPage />
      </>
    );
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Contact Us</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This contact us view is not configured for the active template yet.
      </p>
    </div>
  );
}