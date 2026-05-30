import TemplateFourHomePage from "@/template/(templatefour)/landing/page";
import TemplateOneHomePage from "@/template/(templateone)/templateone-home/page";
import TemplateTwoHomePage from "@/template/(templatetwo)/temptwo-home/page";
import TemplateNineHomePage from "@/template/(templateNine)/landing/page"
import TempFiveHomePage from "@/template/(templatefive)/home/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import PublicWebsiteHomePageDataLoader from "@/components/common/PublicWebsiteHomePageDataLoader";

export default async function LandingPageRoute() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return (
      <>
        <PublicWebsiteHomePageDataLoader />
        <TempFiveHomePage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return (
      <>
        <PublicWebsiteHomePageDataLoader />
        <TemplateFourHomePage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return (
      <>
        <PublicWebsiteHomePageDataLoader />
        <TemplateNineHomePage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    return (
      <>
        <PublicWebsiteHomePageDataLoader />
        <TemplateTwoHomePage />
      </>
    );
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35 
  ) {
    return (
      <>
        <PublicWebsiteHomePageDataLoader />
        <TemplateOneHomePage />
      </>
    );
  }
  
  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Home</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This page is not configured for the active template yet.
      </p>
    </div>
  );

}
