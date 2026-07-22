import TempOneRoomBookingPage from "@/template/(templateone)/tempone-rooms/[slug]/booking/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import TempTwoRoomBookingPage from "@/template/(templatetwo)/temptwo-rooms/[slug]/booking/page";
import TempNineRoomBookingPage from "@/template/(templateNine)/retreats/[slug]/booking/page";
import TempFourRoomBookingPage from "@/template/(templatefour)/suites/[slug]/booking/page";
import TempEightBookingPage from "@/template/(templateeight)/hotelrooms/[slug]/booking/page";
import TempSevenBookingPage from "@/template/(templateseven)/hotelrooms/[slug]/booking/page";
import TempFiveBooking from "@/template/(templatefive)/roomsandsuites/[slug]/booking/page";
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
      title: `Booking | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Booking" };
  }
}

export default async function RoomBookingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { currentOrganization } = await getPublicTemplateContext();
  const { slug } = await params;

  if (currentOrganization.uniqueIdentifier === "template-7") {
    return <TempSevenBookingPage slug={slug} />;
  }

  if (currentOrganization.uniqueIdentifier === "template-8") {
    return <TempEightBookingPage slug={slug} />;
  }



  if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    return <TempOneRoomBookingPage slug={slug} />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 21
  ) {
    return <TempTwoRoomBookingPage slug={slug} />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TempNineRoomBookingPage slug={slug} />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 23
  ) {
    return <TempFourRoomBookingPage slug={slug} />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 24
  ) {
    return <TempFiveBooking slug={slug} />;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Room Booking</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This booking view is not configured for the active template yet.
      </p>
    </div>
  );
}
