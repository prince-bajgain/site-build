"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  getRestaurantCategories,
  createRestaurantCategory,
  updateRestaurantCategory,
  deleteRestaurantCategory,
  type RestaurantCategory,
} from "@/services/client/website-builder/restro-category.api";

let cachedCategories: RestaurantCategory[] | null = null;
let cachedCategoriesPromise: Promise<RestaurantCategory[]> | null = null;

const notifyCategoryChanged = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("restaurant-categories-changed"));
  }
};

export const useRestaurantCategories = (enabled: boolean = true) => {
  const [categories, setCategories] = useState<RestaurantCategory[]>([]);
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
        : await (cachedCategoriesPromise = getRestaurantCategories());

      cachedCategories = fetchedCategories;
      cachedCategoriesPromise = null;
      setCategories(fetchedCategories);
    } catch (error) {
      cachedCategoriesPromise = null;
      console.error("Failed to load restaurant categories:", error);
      toast.error("Failed to load restaurant categories");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadCategories();
  }, [loadCategories]);

  const addCategory = useCallback(async (name: string) => {
    setIsSaving(true);
    try {
      const newCategory = await createRestaurantCategory({ name });
      setCategories((prev) => [newCategory, ...prev]);
      cachedCategories = [newCategory, ...(cachedCategories || [])];
      notifyCategoryChanged();
      toast.success("Category added successfully");
      return newCategory;
    } catch (error) {
      console.error("Failed to create category:", error);
      toast.error("Failed to create category");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateCategory = useCallback(async (slug: string, name: string) => {
    setIsSaving(true);
    try {
      const updatedCategory = await updateRestaurantCategory(slug, { name });
      setCategories((prev) =>
        prev.map((cat) => (cat.slug === slug ? updatedCategory : cat))
      );
      cachedCategories = (cachedCategories || []).map((cat) =>
        cat.slug === slug ? updatedCategory : cat
      );
      notifyCategoryChanged();
      toast.success("Category updated successfully");
      return updatedCategory;
    } catch (error) {
      console.error("Failed to update category:", error);
      toast.error("Failed to update category");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const removeCategory = useCallback(async (slug: string) => {
    setIsSaving(true);
    try {
      await deleteRestaurantCategory(slug);
      setCategories((prev) => prev.filter((cat) => cat.slug !== slug));
      cachedCategories = (cachedCategories || []).filter((cat) => cat.slug !== slug);
      notifyCategoryChanged();
      toast.success("Category deleted successfully");
    } catch (error) {
      console.error("Failed to delete category:", error);
      toast.error("Failed to delete category");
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
