'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { TERMS_CONDITIONS_SECTIONS, PAGE_TYPES } from '@/lib/website-builder/section';

export default function WebsiteBuilderTermsConditionsPage() {
  return (
    <WebsiteBuilderEditor pageTitle="Terms & Conditions" pageType={PAGE_TYPES.termsConditions} initialSections={TERMS_CONDITIONS_SECTIONS} />
  )
}
