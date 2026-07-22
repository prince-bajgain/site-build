
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import TempFourBookingConfirmedPage from "@/template/(templatefour)/reservations/BookingConformation";
import TempNineBookingConfirmedPage from "@/template/(templateNine)/your-stay/components/BookingConformation";
import TempOneBookingConfirmedPage from "@/template/(templateone)/tempone-booking/component/BookingConformation";
import TempEightBookingConfirmedPage from "@/template/(templateeight)/booking/components/BookingConformation";
import TempSevenBookingConfirmedPage from "@/template/(templateseven)/booking/components/BookingConformation";
import { Suspense } from "react";
import TempTwoBookingConfirmedPage from "@/template/(templatetwo)/temptwo-booking/component/BookingConformation";
import TempFiveBookingConfirmedPage from "@/template/(templatefive)/booking/component/BookingConformation";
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
      title: `Booking Confirmation | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Booking Confirmation" };
  }
}
export default async function BookingConfirmedRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (currentOrganization.uniqueIdentifier === "template-7") {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <TempSevenBookingConfirmedPage />
      </Suspense>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-1") {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <TempOneBookingConfirmedPage />
      </Suspense>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-2") {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <TempTwoBookingConfirmedPage />
      </Suspense>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-9") {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <TempNineBookingConfirmedPage />
      </Suspense>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-4") {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <TempFourBookingConfirmedPage />
      </Suspense>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-5") {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <TempFiveBookingConfirmedPage />
      </Suspense>
    );
  }



  if (currentOrganization.uniqueIdentifier === "template-8") {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <TempEightBookingConfirmedPage />
      </Suspense>
    );
  }

  // Add other templates here later as needed
  // if (currentOrganization.uniqueIdentifier === "template-2") {
  //   return <TemplateTwoBookingConfirmed />;
  // }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Booking Confirmed</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This section is not configured for the active template yet.
      </p>
    </div>
  );
}