"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import {
  createGalleryCategory,
  deleteGalleryCategory,
  getGalleryCategories,
  updateGalleryCategory,
  type GalleryCategory,
} from "@/services/client/website-builder/gallery-category.api";

let cachedCategories: GalleryCategory[] | null = null;
let cachedCategoriesPromise: Promise<GalleryCategory[]> | null = null;

const notifyCategoriesChanged = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("gallery-categories-changed"));
  }
};

export const useGalleryCategories = (enabled: boolean = true) => {
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadCategories = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    if (cachedCategories) {
      setCategories(cachedCategories);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const fetchedCategories = cachedCategoriesPromise
        ? await cachedCategoriesPromise
        : await (cachedCategoriesPromise = getGalleryCategories());

      cachedCategories = fetchedCategories;
      cachedCategoriesPromise = null;
      setCategories(fetchedCategories);
    } catch (error) {
      cachedCategoriesPromise = null;
      console.error("Failed to load gallery categories:", error);
      toast.error("Failed to load gallery categories");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadCategories();
    const onChanged = () => {
      void loadCategories();
    };
    window.addEventListener("gallery-categories-changed", onChanged);
    return () => {
      window.removeEventListener("gallery-categories-changed", onChanged);
    };
  }, [loadCategories]);

  const addCategory = useCallback(async (name: string) => {
    setIsSaving(true);
    try {
      const newCategory = await createGalleryCategory({ name });
      setCategories((prev) => [newCategory, ...prev]);
      cachedCategories = [newCategory, ...(cachedCategories || [])];
      notifyCategoriesChanged();
      toast.success("Gallery category added successfully");
      return newCategory;
    } catch (error) {
      console.error("Failed to create gallery category:", error);
      toast.error("Failed to create gallery category");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateCategory = useCallback(async (slug: string, name: string) => {
    setIsSaving(true);
    try {
      const updatedCategory = await updateGalleryCategory(slug, { name });
      setCategories((prev) =>
        prev.map((category) => (category.slug === slug ? updatedCategory : category))
      );
      cachedCategories = (cachedCategories || []).map((category) =>
        category.slug === slug ? updatedCategory : category
      );
      notifyCategoriesChanged();
      toast.success("Gallery category updated successfully");
      return updatedCategory;
    } catch (error) {
      console.error("Failed to update gallery category:", error);
      toast.error("Failed to update gallery category");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const removeCategory = useCallback(async (slug: string) => {
    setIsSaving(true);
    try {
      await deleteGalleryCategory(slug);
      setCategories((prev) => prev.filter((category) => category.slug !== slug));
      cachedCategories = (cachedCategories || []).filter((category) => category.slug !== slug);
      notifyCategoriesChanged();
      toast.success("Gallery category deleted successfully");
    } catch (error) {
      console.error("Failed to delete gallery category:", error);
      toast.error("Failed to delete gallery category");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    categories,
    isLoading,
    isSaving,
    addCategory,
    updateCategory,
    removeCategory,
    refetch: loadCategories,
  };
};