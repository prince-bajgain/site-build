'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { DEFAULT_SECTIONS } from '@/lib/website-builder/section';

export default function WebsiteBuilderAboutPage() {
  return <WebsiteBuilderEditor pageTitle="About Us" initialSections={DEFAULT_SECTIONS} />;
}
