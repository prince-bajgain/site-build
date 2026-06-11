
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import TempOneBookingConfirmedPage from "@/template/(templateone)/tempone-booking/component/BookingConformation";
import { Suspense } from "react";

export default async function BookingConfirmedRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (currentOrganization.uniqueIdentifier === "template-1") {
    return (
      <Suspense fallback={<div>Loading...</div>}>
        <TempOneBookingConfirmedPage />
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