// import TemplateFiveTermsPage from "@/template/(templatefive)/termsandconditions/page";
import TemplateFourTermsPage from "@/template/(templatefour)/terms/page";
import TemplateNineTermsPage from "@/template/(templateNine)/our-promise/page";
// import TemplateTwoTermsPage from "@/template/(templatetwo)/terms/page";
import TemplateOneTermsPage from "@/template/(templateone)/tempone-terms&conditions/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";

export default async function TermsRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    // return <TemplateFiveTermsPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return <TemplateFourTermsPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TemplateNineTermsPage />;
  }

    if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    // return <TemplateTwoTermsPage />;
  }

    if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    return <TemplateOneTermsPage />;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Terms & Conditions</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This section is not configured for the active template yet.
      </p>
    </div>
  );
}
