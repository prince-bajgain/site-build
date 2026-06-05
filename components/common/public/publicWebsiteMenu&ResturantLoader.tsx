"use client";

import { useCommonMenuAndRestaurantPageData } from "@/hooks/public/useCommonMenu&ResturantPage";

export default function PublicWebsiteMenuAndResturantPageDataLoader() {
  useCommonMenuAndRestaurantPageData();
  return null;
}