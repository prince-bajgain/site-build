import TempNineRoomDetail from "@/template/(templateNine)/retreats/[slug]/page";
import TempOneRoomDetail from "@/template/(templateone)/tempone-rooms/[slug]/page";
import TemplateTwoRoomDetail from "@/template/(templatetwo)/temptwo-rooms/[slug]/page";
import TempFourRoomDetail from "@/template/(templatefour)/suites/[slug]/page";
import TempFiveRoomDetail from "@/template/(templatefive)/roomsandsuites/[slug]/page";
import TempEightRoomDetail from "@/template/(templateeight)/hotelrooms/[slug]/page";
import TemplateSevenRoomDetail from "@/template/(templateseven)/hotelrooms/[slug]/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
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

export default async function RoomDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { currentOrganization } = await getPublicTemplateContext();
  const { slug } = await params;

  if (currentOrganization.uniqueIdentifier === "template-7") {
    return <TemplateSevenRoomDetail slug={slug} />;
  }

  if (currentOrganization.uniqueIdentifier === "template-8") {
    return <TempEightRoomDetail slug={slug} />;
  }



  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    return <TemplateTwoRoomDetail slug={slug} />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TempNineRoomDetail slug={slug} />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    return <TempOneRoomDetail slug={slug} />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 5
  ) {
    return <TempFourRoomDetail slug={slug} />;
  }
  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 6
  ) {
    return <TempFiveRoomDetail slug={slug} />;
  }



  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Room Detail</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This room view is not configured for the active template yet.
      </p>
    </div>
  );
}
