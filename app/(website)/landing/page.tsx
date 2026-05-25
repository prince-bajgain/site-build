import AboutUsPage from "@/template/(templatefive)/aboutus/page";
import TemplateFourHomePage from "@/template/(templatefour)/landing/page";
import TemplateOneHomePage from "@/template/(templateone)/templateone-home/page";
import TemplateTwoAboutPage from "@/template/(templatetwo)/temptwo-about/page";
// import TemplateNineHomePage from "@/template/(templateNine)/"
import { getPublicTemplateContext } from "../../../lib/public-template-resolver";

export default async function LandingPageRoute() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return <AboutUsPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return <TemplateFourHomePage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TemplateFourHomePage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    return <TemplateTwoAboutPage />;
  }

  return <TemplateOneHomePage />;
}
