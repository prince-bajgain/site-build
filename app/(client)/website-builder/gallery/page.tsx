'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { GALLERY_SECTIONS, PAGE_TYPES } from '@/lib/website-builder/section';

export default function WebsiteBuilderGalleryPage() {
  return <WebsiteBuilderEditor pageTitle="Gallery" pageType={PAGE_TYPES.gallery} initialSections={GALLERY_SECTIONS} />;
}
