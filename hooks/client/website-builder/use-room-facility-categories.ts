"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import {
  getRoomFacilityCategories,
  type RoomFacilityCategory,
} from "@/services/client/website-builder/rooms/room-facility-category.api";

let cachedCategories: RoomFacilityCategory[] | null = null;
let cachedCategoriesPromise: Promise<RoomFacilityCategory[]> | null = null;

export const useRoomFacilityCategories = (enabled: boolean = true) => {
  const [categories, setCategories] = useState<RoomFacilityCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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
  }, [loadCategories]);

  return {
    categories,
    isLoading,
    refetch: loadCategories,
  };
};