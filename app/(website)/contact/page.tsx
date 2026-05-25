import DefaultContactPage from "./default-contact-page";
import TemplateFourContactPage from "@/template/(templatefour)/contact-us/page";
import TemplateOneContactPage from "@/template/(templateone)/tempone-contact/page";
import { getPublicTemplateContext } from "../../../lib/public-template-resolver";

export default async function ContactPageRoute() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return null;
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

  return <DefaultContactPage />;
}
