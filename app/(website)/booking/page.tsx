import TemplateNineBookingPage from "@/template/(templateNine)/your-stay/page";
import TemplateOneBookingPage from "@/template/(templateone)/tempone-booking/page"
// import TemplateTwoBookingPage from "@/template/(templatetwo)/temptwo-booking/page";
// import TemplateFourBookingPage from "@/template/(templatefour)/tempfour-booking/page";
// import TemplateFiveBookingPage from "@/template/(templatefour)/templatefive-booking/page";
import { getPublicTemplateContext } from "../../../lib/public-template-resolver";

export default async function MenuRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TemplateNineBookingPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    // return <TemplateTwoBookingPage />;
  }


  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    // return <TemplateFiveBookingPage />;
  }

  
  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    // return <TemplateFourBookingPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    return <TemplateOneBookingPage />;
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
