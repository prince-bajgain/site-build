import TemplateFiveTermsPage from "@/template/(templatefive)/privacy/page";
import TemplateFourPrivacyPage from "@/template/(templatefour)/privacy/page";
import TemplateNinePrivacyPage from "@/template/(templateNine)/confidential/page";
import TemplateTwoPrivacyPage from "@/template/(templatetwo)/temptwo-privacy/page";
import TemplateOnePrivacyPage from "@/template/(templateone)/tempone-privacy/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";

export default async function PrivacyPolicyRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5"
  ) {
    return <TemplateFiveTermsPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4"
  ) {
    return <TemplateFourPrivacyPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9"
  ) {
    return <TemplateNinePrivacyPage />;
  }

    if (
    currentOrganization.uniqueIdentifier === "template-2"
  ) {
    return <TemplateTwoPrivacyPage />;
  }

    if (
    currentOrganization.uniqueIdentifier === "template-1"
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
