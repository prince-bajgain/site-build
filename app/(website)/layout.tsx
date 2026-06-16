"use client";

import { useAppSelector } from "@/store/hooks";
import TemplateOneLayout from "@/template/(templateone)/layout";
import TemplateTwoLayout from "@/template/(templatetwo)/layout";
import TemplateFiveLayout from "@/template/(templatefive)/layout";
import TemplateFourLayout from "@/template/(templatefour)/layout";
import ThemeWrapper from "@/components/client/ThemeWrapper";
import TemplateNineLayout from "@/template/(templateNine)/layout";
import VisitTracker from "@/components/common/visit-tracker";
import TemplateEightLayout from "@/template/(templateeight)/layout";

const TEMPLATE_LAYOUT_IDENTIFIER_MAP: Record<
  string,
  React.ComponentType<{ children: React.ReactNode }>
> = {
  "template-5": TemplateFiveLayout,
  "template-4": TemplateFourLayout,
  "template-1": TemplateOneLayout,
  "template-2": TemplateTwoLayout,
  "template-9": TemplateNineLayout,
  "template-8": TemplateEightLayout,
};

const TEMPLATE_LAYOUT_ID_MAP: Record<
  number,
  React.ComponentType<{ children: React.ReactNode }>
> = {
  32: TemplateFiveLayout,
  31: TemplateFourLayout,
  35: TemplateOneLayout,
  33: TemplateTwoLayout,
  37: TemplateNineLayout,
  23: TemplateEightLayout,
};

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const currentOrganization = useAppSelector(
    (state) => state.currentOrganization,
  );

  console.log("demoooooo",currentOrganization);
  
  const LayoutComponent =
    (currentOrganization.uniqueIdentifier &&
      TEMPLATE_LAYOUT_IDENTIFIER_MAP[currentOrganization.uniqueIdentifier]) ||
    (currentOrganization.templateId &&
      TEMPLATE_LAYOUT_ID_MAP[currentOrganization.templateId]) ||
    TemplateOneLayout;


  return (
    <ThemeWrapper theme={currentOrganization.theme}>
      <VisitTracker />
      <LayoutComponent>{children}</LayoutComponent>
    </ThemeWrapper>
  );
}
