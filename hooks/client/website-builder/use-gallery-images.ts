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
import { appendCompressedImage } from "@/lib/image-upload";

// Module-level cache for the "All" images list only.
// Category-filtered views are NOT cached — they're cheap fetches and
// caching them would require invalidation keyed by categorySlug.
let cachedImages: GalleryImage[] | null = null;
let cachedImagesPromise: Promise<GalleryImage[]> | null = null;

// FIX 1: Bust the "All" cache whenever images change so the next
// loadImages() call re-fetches a fresh list from the server.
const invalidateCache = () => {
  cachedImages = null;
  cachedImagesPromise = null;
};

const notifyImagesChanged = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("gallery-images-changed"));
  }
};

export const useGalleryImages = (
  enabled: boolean = true,
  categorySlug?: string
) => {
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
      let fetched: GalleryImage[];

      if (categorySlug && categorySlug !== "All") {
        // Category views always re-fetch; no local cache for filtered results.
        fetched = await getGalleryImagesByCategorySlug(categorySlug);
      } else {
        if (cachedImages) {
          fetched = cachedImages;
        } else {
          const promise =
            cachedImagesPromise ||
            (cachedImagesPromise = getGalleryImages());
          fetched = await promise;
          cachedImages = fetched;
          cachedImagesPromise = null;
        }
      }

      setImages(fetched);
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
    return () =>
      window.removeEventListener("gallery-images-changed", onChanged);
  }, [loadImages]);

  const addImage = useCallback(
    async (file: File, categoryId: number) => {
      setIsSaving(true);
      try {
        const form = new FormData();
        await appendCompressedImage(form, "image", file);
        form.append("category", String(categoryId));

        const saved = await createGalleryImage(form);

        // FIX 2: Invalidate the cache so the next fetch (triggered by
        // notifyImagesChanged) hits the server instead of the stale list.
        // Previously the hook prepended to cachedImages optimistically and
        // called setImages(nextImages) directly — but that set the full
        // unfiltered list on every consumer, even those on a category view,
        // causing a flash of wrong images.
        invalidateCache();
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
    },
    // loadImages is stable (memoised by useCallback above) so including it
    // here does not create a new addImage reference on every render.
    [loadImages]
  );

  const removeImage = useCallback(
    async (id: number) => {
      setIsSaving(true);
      try {
        await deleteGalleryImage(id);

        // FIX 3: Same pattern as addImage — invalidate then re-fetch rather
        // than mutating the cache in place. The optimistic setImages filter
        // was fine for the "All" view but silently broke category views
        // because loadImages() for a category slug never reads cachedImages,
        // so the stale entry lived on until the next full reload.
        invalidateCache();

        // Optimistic local update so the deleted card disappears immediately
        // without waiting for the event re-fetch round-trip.
        setImages((prev) => prev.filter((item) => item.id !== id));

        notifyImagesChanged();
        toast.success("Image deleted");
      } catch (error) {
        console.error("Failed to delete image:", error);
        toast.error("Failed to delete image");
        // Re-fetch to restore the correct list if the server call failed.
        await loadImages();
        throw error;
      } finally {
        setIsSaving(false);
      }
    },
    [loadImages]
  );

  return {
    images,
    isLoading,
    isSaving,
    addImage,
    removeImage,
    refetch: loadImages,
  };
};