'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { HOME_SECTIONS, PAGE_TYPES } from '@/lib/website-builder/section';

export default function WebsiteBuilderHomePage() {
  return <WebsiteBuilderEditor pageTitle="Home" pageType={PAGE_TYPES.home} initialSections={HOME_SECTIONS} />;
}
