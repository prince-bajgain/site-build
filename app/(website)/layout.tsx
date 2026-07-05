import ThemeWrapper from "@/components/client/ThemeWrapper";
import VisitTracker from "@/components/common/visit-tracker";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import CurrentOrganizationHydrator from "@/components/common/current-organization-hydrator";

export default async function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentOrganization, TemplateLayout } = await getPublicTemplateContext();

  return (
    <ThemeWrapper theme={currentOrganization.theme}>
      <CurrentOrganizationHydrator organization={currentOrganization} />
      <VisitTracker />
      <TemplateLayout>{children}</TemplateLayout>
    </ThemeWrapper>
  );
}