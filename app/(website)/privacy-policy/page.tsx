// import TemplateFiveTermsPage from "@/template/(templatefive)/privacyandpolicy/page";
import TemplateFourPrivacyPage from "@/template/(templatefour)/privacy/page";
import TemplateNinePrivacyPage from "@/template/(templateNine)/confidential/page";
// import TemplateTwoTermsPage from "@/template/(templatetwo)/privacypolicy/page";
import TemplateOnePrivacyPage from "@/template/(templateone)/tempone-privacy/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";

export default async function PrivacyPolicyRoutePage() {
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
    return <TemplateFourPrivacyPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TemplateNinePrivacyPage />;
  }

    if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    // return <TemplateTwoPrivacyPage />;
  }

    if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    return <TemplateOnePrivacyPage />;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Privacy Policy</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This section is not configured for the active template yet.
      </p>
    </div>
  );
}
