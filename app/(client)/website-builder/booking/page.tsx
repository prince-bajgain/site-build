'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { PAGE_TYPES, BOOKING_SECTIONS } from '@/lib/website-builder/section';

export default function WebsiteBuilderBookingPage() {
  return (
    <WebsiteBuilderEditor pageTitle="Booking" pageType={PAGE_TYPES.booking} initialSections={BOOKING_SECTIONS} />
  )
}