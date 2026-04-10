'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { DEFAULT_SECTIONS } from '@/lib/website-builder/section';

export default function WebsiteBuilderHomePage() {
  return <WebsiteBuilderEditor pageTitle="Home" initialSections={DEFAULT_SECTIONS} />;
}
