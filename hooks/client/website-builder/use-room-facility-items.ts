"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { useRoomFacilityCategories } from "@/hooks/client/website-builder/use-room-facility-categories";
import {
  createRoomFacilityItem,
  deleteRoomFacilityItem,
  getRoomFacilityItems,
  updateRoomFacilityItem,
  type RoomFacilityItemApiItem,
} from "@/services/client/website-builder/rooms/room-facility-item.api";

let cachedItems: RoomFacilityItemApiItem[] | null = null;
let cachedItemsPromise: Promise<RoomFacilityItemApiItem[]> | null = null;

const notifyItemsChanged = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("room-facility-items-changed"));
  }
};

export const useRoomFacilityItems = (enabled: boolean = true) => {
  const [items, setItems] = useState<RoomFacilityItemApiItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const { categories, isLoading: isCategoriesLoading, refetch: refetchCategories } =
    useRoomFacilityCategories(enabled);

  const loadItems = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    if (cachedItems) {
      setItems(cachedItems);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const fetchedItems = cachedItemsPromise
        ? await cachedItemsPromise
        : await (cachedItemsPromise = getRoomFacilityItems());

      cachedItems = fetchedItems;
      cachedItemsPromise = null;
      setItems(fetchedItems);
    } catch (error) {
      cachedItemsPromise = null;
      console.error("Failed to load room facility items:", error);
      toast.error("Failed to load facility items");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadItems();
  }, [loadItems]);

  useEffect(() => {
    const handleItemsChanged = () => {
      cachedItems = null;
      void loadItems();
    };

    if (typeof window !== "undefined") {
      window.addEventListener("room-facility-items-changed", handleItemsChanged);
      window.addEventListener("room-facility-categories-changed", handleItemsChanged);
    }

    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("room-facility-items-changed", handleItemsChanged);
        window.removeEventListener("room-facility-categories-changed", handleItemsChanged);
      }
    };
  }, [loadItems]);

  const getCategoryName = useCallback(
    (categoryId: number): string => categories.find((category) => category.id === categoryId)?.name || "Unknown",
    [categories],
  );

  const addItem = useCallback(async (payload: { name: string; category: number }) => {
    setIsSaving(true);
    try {
      const newItem = await createRoomFacilityItem(payload);
      setItems((previous) => [newItem, ...previous]);
      cachedItems = [newItem, ...(cachedItems || [])];
      notifyItemsChanged();
      toast.success("Facility item added successfully");
      return newItem;
    } catch (error) {
      console.error("Failed to create room facility item:", error);
      toast.error("Failed to create facility item");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateItem = useCallback(async (id: number, payload: { name?: string; category?: number }) => {
    setIsSaving(true);
    try {
      const updatedItem = await updateRoomFacilityItem(id, payload);
      setItems((previous) => previous.map((item) => (item.id === id ? updatedItem : item)));
      cachedItems = (cachedItems || []).map((item) => (item.id === id ? updatedItem : item));
      notifyItemsChanged();
      toast.success("Facility item updated successfully");
      return updatedItem;
    } catch (error) {
      console.error("Failed to update room facility item:", error);
      toast.error("Failed to update facility item");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const removeItem = useCallback(async (id: number) => {
    setIsSaving(true);
    try {
      await deleteRoomFacilityItem(id);
      setItems((previous) => previous.filter((item) => item.id !== id));
      cachedItems = (cachedItems || []).filter((item) => item.id !== id);
      notifyItemsChanged();
      toast.success("Facility item deleted successfully");
    } catch (error) {
      console.error("Failed to delete room facility item:", error);
      toast.error("Failed to delete facility item");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    items,
    categories,
    isLoading: isLoading || isCategoriesLoading,
    isSaving,
    addItem,
    updateItem,
    removeItem,
    getCategoryName,
    refetch: async () => {
      cachedItems = null;
      await Promise.all([loadItems(), refetchCategories()]);
    },
  };
};