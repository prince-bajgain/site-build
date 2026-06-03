"use client";

import { useCommonContactPageData } from "@/hooks/public/useCommonContactPageData";

export default function PublicWebsiteContactDataLoader() {
  useCommonContactPageData();
  return null;
}