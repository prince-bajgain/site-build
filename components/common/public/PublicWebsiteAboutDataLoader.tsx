"use client";

import { useAboutPageData } from "@/hooks/public/useCommonAboutPageData";

export default function PublicWebsiteAboutDataLoader() {
  useAboutPageData();
  return null;
}