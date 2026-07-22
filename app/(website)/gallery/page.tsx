import GalleryPage from "@/template/(templatefive)/hotelgallery/page";
import TemplateFourGalleryPage from "@/template/(templatefour)/showcase/page";
import TemplateOneGalleryPage from "@/template/(templateone)/tempone-gallery/page";
import TemplateNineGalleryPage from "@/template/(templateNine)/photos/page";
import TemplateTwoGalleryPage from "@/template/(templatetwo)/temptwo-gallery/page";
import TempEightGalleryPage from "@/template/(templateeight)/gallery/page";
import TemplateSevenGalleryPage from "@/template/(templateseven)/gallery/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import PublicWebsiteGalleryDataLoader from "@/components/common/public/PublicWebsiteGalleryDataLoader";
import { getCommonHomePageData } from "@/services/public/common-home-page.api";
import { Metadata } from "next";
import { getImageUrl } from "@/utils/getImageUrl";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getCommonHomePageData();
    const hotelName = data?.header_and_hero?.title || "";
    const description = data?.header_and_hero?.sub_title || "";
   const logoUrl = data?.header_and_hero?.logo
      ? getImageUrl(data.header_and_hero.logo)
      : "/favicon.ico";

    return {
      title: `Gallery | ${hotelName}`,
      description,
      icons: {
        icon: logoUrl,
      },
    };
  } catch {
    return { title: "Gallery" };
  }
}

export default async function GalleryRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (currentOrganization.uniqueIdentifier === "template-8") {
    return (
      <>
        <PublicWebsiteGalleryDataLoader />
        <TempEightGalleryPage />
      </>
    );
  }

  if (currentOrganization.uniqueIdentifier === "template-7") {
    return (
      <>
        <PublicWebsiteGalleryDataLoader />
        <TemplateSevenGalleryPage />
      </>
    );
  }



  if (
    currentOrganization.uniqueIdentifier === "template-5"
  ) {
    return <>
      <PublicWebsiteGalleryDataLoader />
      <GalleryPage />
    </>
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4"
  ) {
    return <>
      <PublicWebsiteGalleryDataLoader />
      <TemplateFourGalleryPage />
    </>
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9"
  ) {
    return <>
      <PublicWebsiteGalleryDataLoader />
      <TemplateNineGalleryPage />
    </>
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1"
  ) {
    return <>
      <PublicWebsiteGalleryDataLoader />
      <TemplateOneGalleryPage />
    </>
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2"
  ) {
    return <>
      <PublicWebsiteGalleryDataLoader />
      <TemplateTwoGalleryPage />
    </>
  }

  return (
    <div className="py-16 md:py-24 px-6 text-center">
      <h1 className="text-3xl md:text-4xl font-semibold">Gallery</h1>
      <p className="mt-4 text-sm md:text-base text-neutral-600">
        This gallery view is not configured for the active template yet.
      </p>
    </div>
  );
}
