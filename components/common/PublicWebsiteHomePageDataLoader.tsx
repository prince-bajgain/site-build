"use client";

import { useCommonGalleryPageData } from "@/hooks/public/useCommonGalleryPageData";

export default function PublicWebsiteHomePageDataLoader() {
  useCommonGalleryPageData();
  return null;
}
