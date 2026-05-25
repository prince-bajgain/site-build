import AboutUsPage from "@/template/(templatefive)/aboutus/page";
import TemplateFourAboutPage from "@/template/(templatefour)/our-story/page";
import TemplateOneAboutPage from "@/template/(templateone)/tempone-about/page";
import TemplateTwoAboutPage from "@/template/(templatetwo)/temptwo-about/page";
import TemplateNineAboutPage from "@/template/(templateNine)/heritage/page";
import { getPublicTemplateContext } from "../../../lib/public-template-resolver";

export default async function AboutUsPageRoute() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return <AboutUsPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TemplateNineAboutPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return <TemplateFourAboutPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    return <TemplateTwoAboutPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    return <TemplateOneAboutPage />;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">About Us</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This about us view is not configured for the active template yet.
      </p>
    </div>
  );
}
