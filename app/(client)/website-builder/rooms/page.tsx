'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { PAGE_TYPES, ROOMS_SECTIONS } from '@/lib/website-builder/section';

export default function WebsiteBuilderRoomsPage() {
  return <WebsiteBuilderEditor pageTitle="Rooms" pageType={PAGE_TYPES.rooms} initialSections={ROOMS_SECTIONS} />;
}
