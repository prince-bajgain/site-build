import FacilitiesPage from "@/template/(templatefive)/hotelfacilities/page";
import TemplateFourFacilitiesPage from "@/template/(templatefour)/amenities/page";
import TemplateTwoFaciltiesPage from "@/template/(templatetwo)/temptwo-facilities/page";
import TemplateOneFacilitiesPage from "@/template/(templateone)/tempone-facilities/page";
import TemplateNineFacilitiesPaage from "@/template/(templateNine)/privileges/page";
import TempEightFacilitiesPage from "@/template/(templateeight)/facilities/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import PublicWebsiteFacilitiesDataLoader from "@/components/common/public/PublicWebsiteFacilitiesDataLoader";

export default async function FacilitiesRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (currentOrganization.uniqueIdentifier === "template-8") {
    return (
      <>
        <PublicWebsiteFacilitiesDataLoader />
        <TempEightFacilitiesPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-5"
  ) {
    return (
      <>
        <PublicWebsiteFacilitiesDataLoader />
        <FacilitiesPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9"
  ) {
    return (
      <>
        <PublicWebsiteFacilitiesDataLoader />
        <TemplateNineFacilitiesPaage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4"
  ) {
    return (
      <>
        <PublicWebsiteFacilitiesDataLoader />
        <TemplateFourFacilitiesPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2"
  ) {
    return (
      <>
        <PublicWebsiteFacilitiesDataLoader />
        <TemplateTwoFaciltiesPage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1"
  ) {
    return (
      <>
        <PublicWebsiteFacilitiesDataLoader />
        <TemplateOneFacilitiesPage />
      </>
    );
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
