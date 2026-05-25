import RoomsAndSuitesPage from "@/template/(templatefive)/roomsandsuites/page";
import TemplateFourRoomsPage from "@/template/(templatefour)/suites/page";
import TempNineRoomsPage from "@/template/(templateNine)/retreats/page";
// import TempOneRoomsPage from "@/template/(templateone)/tempone-rooms/page";
// import TemplateTwoRoomsPage from "@/template/(templatetwo)/temptwo-rooms/page";
import { getPublicTemplateContext } from "../../../lib/public-template-resolver";

export default async function RoomsPage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return <RoomsAndSuitesPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return <TemplateFourRoomsPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TempNineRoomsPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    // return <TemplateTwoRoomsPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    // return <TempOneRoomsPage />;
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
