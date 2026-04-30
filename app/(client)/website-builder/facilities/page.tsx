'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { FACILITIES_SECTIONS, PAGE_TYPES } from '@/lib/website-builder/section';

export default function WebsiteBuilderFacilitiesPage() {
  return <WebsiteBuilderEditor pageTitle="Facilities" pageType={PAGE_TYPES.facilities} initialSections={FACILITIES_SECTIONS} />;
}
