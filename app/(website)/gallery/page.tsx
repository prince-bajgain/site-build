import GalleryPage from "@/template/(templatefive)/hotelgallery/page";
import TemplateFourGalleryPage from "@/template/(templatefour)/showcase/page";
import TemplateOneGalleryPage from "@/template/(templateone)/tempone-gallery/page";
import TemplateNineGalleryPage from "@/template/(templateNine)/photos/page";
import TemplateTwoGalleryPage from "@/template/(templatetwo)/temptwo-gallery/page";
import { getPublicTemplateContext } from "@/lib/public-template-resolver";
import PublicWebsiteHomePageDataLoader from "@/components/common/PublicWebsiteHomePageDataLoader";

export default async function GalleryRoutePage() {
  const { currentOrganization } = await getPublicTemplateContext();

  if (
    currentOrganization.uniqueIdentifier === "template-5"
  ) {
    return <>
    <PublicWebsiteHomePageDataLoader />
      <GalleryPage />
    </>
  }

  if (
    currentOrganization.uniqueIdentifier === "template-4"
  ) {
    return <>  
    <PublicWebsiteHomePageDataLoader />
      <TemplateFourGalleryPage />
    </>
  }

  if (
    currentOrganization.uniqueIdentifier === "template-9"
  ) {
    return <>  
    <PublicWebsiteHomePageDataLoader />
      <TemplateNineGalleryPage />
    </>
  }

  if (
    currentOrganization.uniqueIdentifier === "template-1"
  ) {
    return <>  
    <PublicWebsiteHomePageDataLoader />
      <TemplateOneGalleryPage />
    </>
  }

  if (
    currentOrganization.uniqueIdentifier === "template-2"
  ) {
    return <>  
    <PublicWebsiteHomePageDataLoader />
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
