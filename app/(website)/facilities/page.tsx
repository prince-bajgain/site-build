import FacilitiesPage from "@/template/(templatefive)/hotelfacilities/page";
import TemplateFourFacilitiesPage from "@/template/(templatefour)/amenities/page";
import FacilitiesSection from "@/template/(templateone)/templateone-home/component/FacilitesSection";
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

  return <FacilitiesSection />;
}
