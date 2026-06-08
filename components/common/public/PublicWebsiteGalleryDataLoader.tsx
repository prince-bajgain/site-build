"use client";

import { useCommonGalleryPageData } from "@/hooks/public/useCommonGalleryPageData";

export default function PublicWebsiteGalleryDataLoader() {
  useCommonGalleryPageData();
  return null;
}
