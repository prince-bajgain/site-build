'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { PRIVACY_POLICY_SECTIONS, PAGE_TYPES } from '@/lib/website-builder/section';

export default function WebsiteBuilderPrivacyPolicyPage() {
  return (
    <WebsiteBuilderEditor pageTitle="Privacy Policy" pageType={PAGE_TYPES.privacyPolicy} initialSections={PRIVACY_POLICY_SECTIONS} />
  )
}
