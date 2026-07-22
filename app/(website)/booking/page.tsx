import TemplateNineBookingPage from "@/template/(templateNine)/your-stay/page";
import TemplateOneBookingPage from "@/template/(templateone)/tempone-booking/page"
import TemplateTwoBookingPage from "@/template/(templatetwo)/temptwo-booking/page";
import TemplateFourBookingPage from "@/template/(templatefour)/reservations/page";
import TemplateFiveBookingPage from "@/template/(templatefive)/booking/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import TemplateEightBookingPage from "@/template/(templateeight)/booking/page";
import TemplateSevenBookingPage from "@/template/(templateseven)/booking/page";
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
      title: `Bookings | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Bookings" };
  }
}
export default async function MenuRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-7"
  ) {
    return <TemplateSevenBookingPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9"
  ) {
    return <TemplateNineBookingPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2"
  ) {
    return <TemplateTwoBookingPage />;
  }


  if (
    currentOrganization.uniqueIdentifier === "template-5"
  ) {
    return <TemplateFiveBookingPage />;
  }


  if (
    currentOrganization.uniqueIdentifier === "template-4"
  ) {
    return <TemplateFourBookingPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1"
  ) {
    return <TemplateOneBookingPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-8"
  ) {
    return <TemplateEightBookingPage />;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Bookings</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This section is not configured for the active template yet.
      </p>
    </div>
  );
}
