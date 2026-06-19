'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { CONTACT_SECTIONS, PAGE_TYPES } from '@/lib/website-builder/section';

export default function WebsiteBuilderAboutPage() {
  return <WebsiteBuilderEditor pageTitle="Contact Us" pageType={PAGE_TYPES.contact} initialSections={CONTACT_SECTIONS} />;
}
