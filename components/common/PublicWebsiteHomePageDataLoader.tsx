"use client";

import { useCommonHomePageData } from "@/hooks/public/useCommonHomePageData";

export default function PublicWebsiteHomePageDataLoader() {
  useCommonHomePageData();
  return null;
}
