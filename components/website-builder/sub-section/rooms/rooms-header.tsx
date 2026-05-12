"use client";

import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { PageType } from "@/lib/website-builder/section";
import {
  getCommonBannerImages,
  resolveBannerImageUrl,
  type CommonBannerImageField,
  type CommonBannerImages,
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
      return {
        fieldName: "our_story_page",
      };
    case "rooms":
      return {
        fieldName: "rooms_page",
      };
    case "facilities":
      return {
        fieldName: "facilities_page",
      };
    case "gallery":
      return {
        fieldName: "gallery_page",
      };
    case "restaurant-menu":
      return {
        fieldName: "resturant_and_menu_page",
      };
    case "privacy-policy":
    case "terms-conditions":
      return {
        fieldName: "contact_page",
      };
    default:
      return {
        fieldName: null,
      };
  }
};

export default function CommonHeaderSection({ pageType }: CommonHeaderSectionProps) {
  const [bannerImages, setBannerImages] = useState<CommonBannerImages | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const bannerConfig = useMemo(() => getBannerConfig(pageType), [pageType]);

  useEffect(() => {
    let isMounted = true;

    const loadBannerImages = async () => {
      setIsLoading(true);
      try {
        const response = await getCommonBannerImages();
        if (!isMounted) return;
        setBannerImages(response);
      } catch (error) {
        console.error("Failed to load common banner images:", error);
        toast.error("Failed to load banner image");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadBannerImages();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!imageFile) {
      const existingValue = bannerConfig.fieldName && bannerImages
        ? bannerImages[bannerConfig.fieldName]
        : null;
      setImagePreviewUrl(resolveBannerImageUrl(existingValue));
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [bannerConfig.fieldName, bannerImages, imageFile]);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setImageFile(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const resetPreview = () => {
    setImageFile(null);
    setImagePreviewUrl(resolveBannerImageUrl(bannerConfig.fieldName && bannerImages ? bannerImages[bannerConfig.fieldName] : null));
  };

  const handleSave = async () => {
    if (!bannerConfig.fieldName) {
      toast.info("This page header is not configurable yet.");
      return;
    }

    if (!imageFile) {
      toast.error("Please choose a banner image first");
      return;
    }

    setIsSaving(true);
    try {
      const updated = await updateCommonBannerImage(bannerConfig.fieldName, imageFile);
      setBannerImages(updated);
      setImageFile(null);
      setImagePreviewUrl(resolveBannerImageUrl(updated[bannerConfig.fieldName]));
      toast.success("Banner image updated successfully");
    } catch (error) {
      console.error("Failed to update common banner image:", error);
      toast.error("Failed to update banner image");
    } finally {
      setIsSaving(false);
    }
  };

  const currentImageUrl = imagePreviewUrl;

  return (
    <div className="space-y-4 p-5">

      <div>
        <label className="mb-2 block text-sm font-normal text-foreground">
          Banner Image
        </label>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          className="hidden"
          onChange={handleFileChange}
          disabled={isLoading || isSaving || !bannerConfig.fieldName}
        />

        {currentImageUrl ? (
          <div className="relative overflow-hidden rounded-md border border-border bg-muted">
            <img
              src={currentImageUrl}
              alt={`Header Image preview`}
              className="h-56 w-full object-cover"
            />
            <button
              type="button"
              onClick={resetPreview}
              className="absolute right-2 top-2 rounded-sm bg-white/90 p-1 text-foreground shadow hover:bg-white"
              aria-label="Reset image preview"
              disabled={isLoading || isSaving || !bannerConfig.fieldName}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isLoading || isSaving || !bannerConfig.fieldName}
            className="flex min-h-44 w-full cursor-pointer flex-col items-center justify-center border border-dashed border-border p-8 transition-colors hover:border-foreground/50 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
            <p className="text-center text-base text-foreground">Click or drag and drop to upload a file</p>
            <p className="mt-1 text-center text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</p>
          </button>
        )}
      </div>

      <div className="flex items-center justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          className="h-10 min-w-28 text-base"
          onClick={resetPreview}
          disabled={isLoading || isSaving || !bannerConfig.fieldName}
        >
          Reset
        </Button>
        <Button
          type="button"
          className="h-10 min-w-32 bg-secondary-4 text-base text-white hover:bg-secondary-5"
          onClick={() => void handleSave()}
          disabled={isLoading || isSaving || !bannerConfig.fieldName || !imageFile}
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </div>
  );
}