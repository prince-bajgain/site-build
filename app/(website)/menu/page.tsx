import TemplateFiveMenuPage from "@/template/(templatefive)/restaurantandmenu/page";
import TemplateFourMenuPage from "@/template/(templatefour)/dining/page";
import TemplateNineMenuPage from "@/template/(templateNine)/flavors/page";
import TemplateTwoMenuPage from "@/template/(templatetwo)/temptwo-resturant/page";
import TemplateOneMenuPage from "@/template/(templateone)/tempone-menu/page";
import TempEightMenuPage from "@/template/(templateeight)/menu/page";
import TempSevenMenuPage from "@/template/(templateseven)/menu/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import PublicWebsiteMenuAndResturantPageDataLoader from "@/components/common/public/publicWebsiteMenu&ResturantLoader";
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
      title: `Menu | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Menu" };
  }
}

export default async function MenuRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (currentOrganization.uniqueIdentifier === "template-8") {
    return (
      <>
        <PublicWebsiteMenuAndResturantPageDataLoader />
        <TempEightMenuPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-7") {
    return (
      <>
        <PublicWebsiteMenuAndResturantPageDataLoader />
        <TempSevenMenuPage />
      </>
    );
  }


  if (
    currentOrganization.uniqueIdentifier === "template-5"
  ) {
    return <>
      <PublicWebsiteMenuAndResturantPageDataLoader />
      <TemplateFiveMenuPage />
    </>;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4"
  ) {
    return <>
      <PublicWebsiteMenuAndResturantPageDataLoader />
      <TemplateFourMenuPage />
    </>;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9"
  ) {
    return <>
      <PublicWebsiteMenuAndResturantPageDataLoader />
      <TemplateNineMenuPage />
    </>;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2"
  ) {
    return <>
      <PublicWebsiteMenuAndResturantPageDataLoader />
      <TemplateTwoMenuPage />
    </>;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1"
  ) {
    return <>
      <PublicWebsiteMenuAndResturantPageDataLoader />
      <TemplateOneMenuPage />
    </>;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Restaurant & Menu</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This section is not configured for the active template yet.
      </p>
    </div>
  );
}
