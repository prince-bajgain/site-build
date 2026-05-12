"use client";

import type { ChangeEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Upload } from "lucide-react";

import type { PageType } from "@/lib/website-builder/section";
import {
  getCommonBannerImages,
  resolveBannerImageUrl,
  type CommonBannerImageField,
  updateCommonBannerImage,
} from "@/services/client/website-builder/common-header.api";

type CommonHeaderSectionProps = {
  pageType: PageType;
};

type BannerConfig = {
  fieldName: CommonBannerImageField | null;
};

const getBannerConfig = (pageType: PageType): BannerConfig => {
  switch (pageType) {
    case "about":
      return { fieldName: "our_story_page" };
    case "rooms":
      return { fieldName: "rooms_page" };
    case "facilities":
      return { fieldName: "facilities_page" };
    case "gallery":
      return { fieldName: "gallery_page" };
    case "restaurant-menu":
      return { fieldName: "resturant_and_menu_page" };
    case "privacy-policy":
    case "terms-conditions":
      return { fieldName: "contact_page" };
    default:
      return { fieldName: null };
  }
};

export default function CommonHeaderSection({ pageType }: CommonHeaderSectionProps) {
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const bannerConfig = useMemo(() => getBannerConfig(pageType), [pageType]);

  useEffect(() => {
    let isMounted = true;

    const loadBannerImages = async () => {
      setIsLoading(true);
      try {
        const response = await getCommonBannerImages();
        if (!isMounted) return;
        if (bannerConfig.fieldName) {
          const url = resolveBannerImageUrl(response[bannerConfig.fieldName]);
          setImagePreviewUrl(url);
        }
      } catch (error) {
        console.error("Failed to load common banner images:", error);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void loadBannerImages();

    return () => {
      isMounted = false;
    };
  }, [bannerConfig.fieldName]);

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !bannerConfig.fieldName) return;

    try {
      const updated = await updateCommonBannerImage(bannerConfig.fieldName, file);
      const url = resolveBannerImageUrl(updated[bannerConfig.fieldName]);
      setImagePreviewUrl(url);
      toast.success("Banner image updated successfully");
    } catch (error) {
      console.error("Failed to update banner image:", error);
      toast.error("Failed to update banner image");
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-4 p-5">
      <div>
        <label className="text-sm font-medium text-foreground block mb-2">
          Banner Image
        </label>
        <div className="relative overflow-hidden rounded-md border border-border bg-muted">
          {imagePreviewUrl ? (
            <label className="relative h-28 w-full cursor-pointer">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                className="hidden"
                onChange={handleImageChange}
                disabled={isLoading}
              />
              <img
                src={imagePreviewUrl}
                alt="Banner preview"
                className="h-56 w-full object-cover"
              />
            </label>
          ) : (
            <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center p-8 text-center transition-colors hover:bg-muted/70">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                className="hidden"
                onChange={handleImageChange}
                disabled={isLoading}
              />
              <Upload className="mb-2 h-10 w-10 text-muted-foreground" />
              <p className="text-base text-foreground">Click or drag and drop to upload a file</p>
              <p className="mt-1 text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</p>
            </label>
          )}
        </div>
      </div>
    </div>
  );
}