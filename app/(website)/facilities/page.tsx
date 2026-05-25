import FacilitiesPage from "@/template/(templatefive)/hotelfacilities/page";
import TemplateFourFacilitiesPage from "@/template/(templatefour)/amenities/page";
// import TemplateTwoFaciltiesPage from "@/template/(templatetwo)/facilities/page";
// import TemplateOneFacilitiesPage from "@/template/(templateone)/facilities/page";
import TemplateNineFacilitiesPaage from "@/template/(templateNine)/privileges/page";
import { getPublicTemplateContext } from "../../../lib/public-template-resolver";

export default async function FacilitiesRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return <FacilitiesPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TemplateNineFacilitiesPaage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return <TemplateFourFacilitiesPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    // return <TemplateTwoFacilitiesPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    // return <TemplateOneFacilitiesPage />;
  }


  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Facilities</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This facilities view is not configured for the active template yet.
      </p>
    </div>
  );
}
