"use client";

import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";

export default function PublicWebsiteFacilitiesDataLoader() {
  useCommonFacilitiesPageData();
  return null;
}