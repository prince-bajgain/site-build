"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  createGalleryImage,
  deleteGalleryImage,
  getGalleryImages,
  getGalleryImagesByCategorySlug,
  type GalleryImage,
} from "@/services/client/website-builder/gallery-image.api";

let cachedImages: GalleryImage[] | null = null;
let cachedImagesPromise: Promise<GalleryImage[]> | null = null;

const notifyImagesChanged = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("gallery-images-changed"));
  }
};

export const useGalleryImages = (enabled: boolean = true, categorySlug?: string) => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadImages = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      let fetched: GalleryImage[] = [];
      if (categorySlug && categorySlug !== "All") {
        // fetch by category slug
        const raw = await getGalleryImagesByCategorySlug(categorySlug);
        fetched = raw;
      } else {
        if (cachedImages) {
          fetched = cachedImages;
        } else {
          const promise = cachedImagesPromise || (cachedImagesPromise = getGalleryImages());
          fetched = await promise;
          cachedImages = fetched;
          cachedImagesPromise = null;
        }
      }
      setImages(fetched as GalleryImage[]);
    } catch (error) {
      console.error("Failed to load gallery images:", error);
      toast.error("Failed to load gallery images");
    } finally {
      setIsLoading(false);
    }
  }, [enabled, categorySlug]);

  useEffect(() => {
    void loadImages();
    const onChanged = () => void loadImages();
    window.addEventListener("gallery-images-changed", onChanged);
    return () => window.removeEventListener("gallery-images-changed", onChanged);
  }, [loadImages]);

  const addImage = useCallback(async (file: File, categoryId: number) => {
    setIsSaving(true);
    try {
      const form = new FormData();
      form.append("image", file);
      form.append("category", String(categoryId));
      const saved = await createGalleryImage(form);
      const nextImages = [saved, ...(cachedImages || [])];
      cachedImages = nextImages;
      setImages(nextImages);
      notifyImagesChanged();
      toast.success("Image uploaded");
      return saved;
    } catch (error) {
      console.error("Failed to upload image:", error);
      toast.error("Failed to upload image");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const removeImage = useCallback(async (id: number) => {
    setIsSaving(true);
    try {
      await deleteGalleryImage(id);
      const nextImages = (cachedImages || []).filter((i) => i.id !== id);
      cachedImages = nextImages;
      setImages((current) => current.filter((item) => item.id !== id));
      notifyImagesChanged();
      toast.success("Image deleted");
    } catch (error) {
      console.error("Failed to delete image:", error);
      toast.error("Failed to delete image");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    images,
    isLoading,
    isSaving,
    addImage,
    removeImage,
    refetch: loadImages,
  };
};
