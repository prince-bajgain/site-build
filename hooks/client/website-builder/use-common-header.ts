"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getCommonBannerImages, resolveBannerImageUrl, updateCommonBannerImage } from "@/services/client/website-builder/common-header.api";
import type { PageType } from "@/lib/website-builder/section";
import type { CommonBannerImages, CommonBannerImageField } from "@/services/client/website-builder/common-header.api";

let cachedCommonBannerImages: CommonBannerImages | null = null;
let cachedCommonBannerImagesPromise: Promise<CommonBannerImages> | null = null;

const getBannerField = (pageType: PageType): CommonBannerImageField | null => {
  switch (pageType) {
    case "about":
      return "our_story_page";
    case "rooms":
      return "rooms_page";
    case "facilities":
      return "facilities_page";
    case "gallery":
      return "gallery_page";
    case "restaurant-menu":
      return "resturant_and_menu_page";
    case "privacy-policy":
      return "privacy_and_policy_page";
    case "terms-conditions":
      return "terms_and_conditions_page";
    case "bookings":
      return "booking_page";
    case "contact-us":
      return "contact_page";
    default:
      return null;
  }
};

export const useCommonHeader = (pageType: PageType | null) => {
  const [data, setData] = useState<CommonBannerImages | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const field = useMemo(() => (pageType ? getBannerField(pageType) : null), [pageType]);

  const load = useCallback(async () => {
    if (!field) {
      setIsLoading(false);
      return;
    }

    if (cachedCommonBannerImages) {
      setData(cachedCommonBannerImages);
      const url = cachedCommonBannerImages[field]
        ? resolveBannerImageUrl(cachedCommonBannerImages[field])
        : null;
      setImagePreviewUrl(url);
      setImageFile(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const resp = cachedCommonBannerImagesPromise
        ? await cachedCommonBannerImagesPromise
        : await (cachedCommonBannerImagesPromise = getCommonBannerImages());

      cachedCommonBannerImages = resp;
      cachedCommonBannerImagesPromise = null;
      setData(resp);
      const url = resp && resp[field] ? resolveBannerImageUrl(resp[field]) : null;
      setImagePreviewUrl(url);
      setImageFile(null);
    } catch (err) {
      cachedCommonBannerImagesPromise = null;
      console.error("Failed to load common banner images:", err);
      toast.error("Failed to load banner image");
    } finally {
      setIsLoading(false);
    }
  }, [field]);

  useEffect(() => {
    void load();
  }, [load]);

  const setFile = useCallback((file: File | null) => {
    setImageFile(file);
    if (!file) {
      // reset to existing
      const existing = data && field ? data[field] : null;
      setImagePreviewUrl(existing ? resolveBannerImageUrl(existing) : null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setImagePreviewUrl(objectUrl);
  }, [data, field]);

  const clearFile = useCallback(() => setFile(null), [setFile]);

  const save = useCallback(async () => {
    if (!field) return;
    if (!imageFile) {
      toast.error("Please choose a banner image first");
      return;
    }
    setIsSaving(true);
    try {
      const updated = await updateCommonBannerImage(field, imageFile);
      setData(updated as CommonBannerImages);
      cachedCommonBannerImages = updated as CommonBannerImages;
      cachedCommonBannerImagesPromise = null;
      setImageFile(null);
      setImagePreviewUrl(resolveBannerImageUrl(updated[field]));
      toast.success("Banner image updated successfully");
    } catch (err) {
      console.error("Failed to update banner image:", err);
      toast.error("Failed to update banner image");
    } finally {
      setIsSaving(false);
    }
  }, [field, imageFile]);

  const isDirty = Boolean(imageFile);

  return {
    imagePreviewUrl,
    setFile,
    clearFile,
    isLoading,
    isSaving,
    isDirty,
    save,
    reload: load,
  } as const;
};
