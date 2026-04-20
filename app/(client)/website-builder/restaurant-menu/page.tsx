'use client';

import WebsiteBuilderEditor from '@/components/website-builder/website-builder-editor';
import { RESTAURANT_SECTIONS, PAGE_TYPES } from '@/lib/website-builder/section';

export default function WebsiteBuilderRestaurantPage() {
  return <WebsiteBuilderEditor pageTitle="Restaurant" pageType={PAGE_TYPES.restaurantMenu} initialSections={RESTAURANT_SECTIONS} />;
}
