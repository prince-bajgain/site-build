'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { ABOUT_SECTIONS, PAGE_TYPES } from '@/lib/website-builder/section';

export default function WebsiteBuilderAboutPage() {
  return <WebsiteBuilderEditor pageTitle="About Us" pageType={PAGE_TYPES.about} initialSections={ABOUT_SECTIONS} />;
}
