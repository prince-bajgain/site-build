import RoomsAndSuitesPage from "@/template/(templatefive)/roomsandsuites/page";
import TemplateFourRoomsPage from "@/template/(templatefour)/suites/page";
import TempNineRoomsPage from "@/template/(templateNine)/retreats/page";
import TempOneRoomsPage from "@/template/(templateone)/tempone-rooms/page";
import TemplateTwoRoomsPage from "@/template/(templatetwo)/temptwo-rooms/page";
import TempEightRoomsPage from "@/template/(templateeight)/hotelrooms/page";
import TemplateSevenRoomsPage from "@/template/(templateseven)/hotelrooms/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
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
      title: `Rooms | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Rooms" };
  }
}

export default async function RoomsPage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (currentOrganization.uniqueIdentifier === "template-8") {
    return <TempEightRoomsPage />;
  }

  if (currentOrganization.uniqueIdentifier === "template-7") {
    return <TemplateSevenRoomsPage />;
  }

  if (currentOrganization.uniqueIdentifier === "template-5") {
    return <RoomsAndSuitesPage />;
  }

  if (currentOrganization.uniqueIdentifier === "template-4") {
    return <TemplateFourRoomsPage />;
  }

  if (currentOrganization.uniqueIdentifier === "template-9") {
    return <TempNineRoomsPage />;
  }

  if (currentOrganization.uniqueIdentifier === "template-2") {
    return <TemplateTwoRoomsPage />;
  }

  if (currentOrganization.uniqueIdentifier === "template-1") {
    return <TempOneRoomsPage />;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Rooms</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This rooms view is not configured for the active template yet.
      </p>
    </div>
  );
}


