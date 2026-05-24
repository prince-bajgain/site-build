import RoomsAndSuitesPage from "@/template/(templatefive)/roomsandsuites/page";
import TemplateFourRoomsPage from "@/template/(templatefour)/suites/page";
import RoomSection from "@/template/(templateone)/templateone-home/component/RoomSection";
import { getPublicTemplateContext } from "../../../lib/public-template-resolver";

export default async function RoomsPage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5" ||
    currentOrganization.templateId === 32
  ) {
    return <RoomsAndSuitesPage />;
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4" ||
    currentOrganization.templateId === 31
  ) {
    return <TemplateFourRoomsPage />;
  }

  return <RoomSection />;
}
