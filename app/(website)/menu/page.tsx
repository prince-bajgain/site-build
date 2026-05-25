import TemplateFiveMenuPage from "@/template/(templatefive)/restaurantandmenu/page";
import TemplateFourMenuPage from "@/template/(templatefour)/dining/page";
import TemplateNineMenuPage from "@/template/(templateNine)/flavors/page";
import TemplateTwoMenuPage from "@/template/(templatetwo)/temptwo-resturant/page";
import TemplateOneMenuPage from "@/template/(templateone)/tempone-menu/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";

export default async function MenuRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return <TemplateFiveMenuPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return <TemplateFourMenuPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9" ||
    currentOrganization.templateId === 22
  ) {
    return <TemplateNineMenuPage />;
  }

    if (
    currentOrganization.uniqueIdentifier === "template-2" ||
    currentOrganization.templateId === 33
  ) {
    return <TemplateTwoMenuPage />;
  }

    if (
    currentOrganization.uniqueIdentifier === "template-1" ||
    currentOrganization.templateId === 35
  ) {
    return <TemplateOneMenuPage />;
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Restaurant & Menu</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This section is not configured for the active template yet.
      </p>
    </div>
  );
}
