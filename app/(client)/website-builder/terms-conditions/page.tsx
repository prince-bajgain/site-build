'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { PAGE_TYPES, TERMS_CONDITIONS_SECTIONS } from '@/lib/website-builder/section';

export default function WebsiteBuilderTermsPolicyPage() {
  return (
    <WebsiteBuilderEditor pageTitle="Terms & Conditions" pageType={PAGE_TYPES.termsConditions} initialSections={TERMS_CONDITIONS_SECTIONS} />
  )
}
