"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import {
  createRoomFacilityCategory,
  deleteRoomFacilityCategory,
  getRoomFacilityCategories,
  updateRoomFacilityCategory,
  type RoomFacilityCategory,
} from "@/services/client/website-builder/rooms/room-facility-category.api";

let cachedCategories: RoomFacilityCategory[] | null = null;
let cachedCategoriesPromise: Promise<RoomFacilityCategory[]> | null = null;

const notifyCategoriesChanged = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("room-facility-categories-changed"));
  }
};

export const useRoomFacilityCategories = (enabled: boolean = true) => {
  const [categories, setCategories] = useState<RoomFacilityCategory[]>([]);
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
        : await (cachedCategoriesPromise = getRoomFacilityCategories());

      cachedCategories = fetchedCategories;
      cachedCategoriesPromise = null;
      setCategories(fetchedCategories);
    } catch (error) {
      cachedCategoriesPromise = null;
      console.error("Failed to load room facility categories:", error);
      toast.error("Failed to load room facility categories");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadCategories();
    const handleCategoriesChanged = () => {
      cachedCategories = null;
      void loadCategories();
    };

    if (typeof window !== "undefined") {
      window.addEventListener("room-facility-categories-changed", handleCategoriesChanged);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("room-facility-categories-changed", handleCategoriesChanged);
      }
    };
  }, [loadCategories]);

  const addCategory = useCallback(async (name: string) => {
    setIsSaving(true);
    try {
      const newCategory = await createRoomFacilityCategory({ name });
      setCategories((previous) => [newCategory, ...previous]);
      cachedCategories = [newCategory, ...(cachedCategories || [])];
      notifyCategoriesChanged();
      toast.success("Facility category added successfully");
      return newCategory;
    } catch (error) {
      console.error("Failed to create room facility category:", error);
      toast.error("Failed to create facility category");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateCategory = useCallback(async (slug: string, name: string) => {
    setIsSaving(true);
    try {
      const updatedCategory = await updateRoomFacilityCategory(slug, { name });
      setCategories((previous) =>
        previous.map((category) => (category.slug === slug ? updatedCategory : category)),
      );
      cachedCategories = (cachedCategories || []).map((category) =>
        category.slug === slug ? updatedCategory : category,
      );
      notifyCategoriesChanged();
      toast.success("Facility category updated successfully");
      return updatedCategory;
    } catch (error) {
      console.error("Failed to update room facility category:", error);
      toast.error("Failed to update facility category");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const removeCategory = useCallback(async (slug: string) => {
    setIsSaving(true);
    try {
      await deleteRoomFacilityCategory(slug);
      setCategories((previous) => previous.filter((category) => category.slug !== slug));
      cachedCategories = (cachedCategories || []).filter((category) => category.slug !== slug);
      notifyCategoriesChanged();
      toast.success("Facility category deleted successfully");
    } catch (error) {
      console.error("Failed to delete room facility category:", error);
      toast.error("Failed to delete facility category");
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