import type { ReactNode } from "react";
import { getPublicTemplateContext } from "../../lib/public-template-resolver";

export default async function WebsiteLayout({ children }: { children: ReactNode }) {
  const { TemplateLayout } = await getPublicTemplateContext();

  return <TemplateLayout>{children}</TemplateLayout>;
}
