import TemplateFourContactPage from "@/template/(templatefour)/contact-us/page";
import TemplateOneContactPage from "@/template/(templateone)/tempone-contact/page";
import TemplateNineContactPage from "@/template/(templateNine)/find-us/page";
import TemplateFiveContactPage from "@/template/(templatefive)/contactus/page";
// import TemplateTwoContactPage from "@/template/(templatetwo)/temptwo-contact/page";
import { getPublicTemplateContext } from "../../../lib/public-template-resolver";

export default async function ContactPageRoute() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return <TemplateFiveContactPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TemplateNineContactPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    // return <TemplateTwoContactPage />;
  }


  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return <TemplateFourContactPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    return <TemplateOneContactPage />;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Contact Us</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This contact us view is not configured for the active template yet.
      </p>
    </div>
  );
}
