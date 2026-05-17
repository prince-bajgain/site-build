"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  getRestaurantMenuItems,
  createRestaurantMenuItem,
  updateRestaurantMenuItem,
  deleteRestaurantMenuItem,
  type RestaurantMenuItem,
} from "@/services/client/website-builder/restro-menu.api";

let cachedMenuItems: RestaurantMenuItem[] | null = null;
let cachedMenuItemsPromise: Promise<RestaurantMenuItem[]> | null = null;

export const useRestaurantMenuItems = (enabled: boolean = true) => {
  const [items, setItems] = useState<RestaurantMenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadMenuItems = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    if (cachedMenuItems) {
      setItems(cachedMenuItems);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const fetchedItems = cachedMenuItemsPromise
        ? await cachedMenuItemsPromise
        : await (cachedMenuItemsPromise = getRestaurantMenuItems());

      cachedMenuItems = fetchedItems;
      cachedMenuItemsPromise = null;
      setItems(fetchedItems);
    } catch (error) {
      cachedMenuItemsPromise = null;
      console.error("Failed to load restaurant menu items:", error);
      toast.error("Failed to load restaurant menu items");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadMenuItems();
  }, [loadMenuItems]);

  const addMenuItem = useCallback(async (item: {
    dish_name: string;
    price: string;
    types: string[];
    categories: string[];
  }) => {
    setIsSaving(true);
    try {
      const newItem = await createRestaurantMenuItem({
        ...item,
        available: true,
      });
      setItems((prev) => [newItem, ...prev]);
      cachedMenuItems = [newItem, ...(cachedMenuItems || [])];
      toast.success("Menu item added successfully");
      return newItem;
    } catch (error) {
      console.error("Failed to create menu item:", error);
      toast.error("Failed to create menu item");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateMenuItem = useCallback(async (id: number, item: Partial<RestaurantMenuItem>) => {
    setIsSaving(true);
    try {
      const updatedItem = await updateRestaurantMenuItem(id, item as any);
      setItems((prev) =>
        prev.map((i) => (i.id === id ? updatedItem : i))
      );
      cachedMenuItems = (cachedMenuItems || []).map((i) =>
        i.id === id ? updatedItem : i
      );
      toast.success("Menu item updated successfully");
      return updatedItem;
    } catch (error) {
      console.error("Failed to update menu item:", error);
      toast.error("Failed to update menu item");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const removeMenuItem = useCallback(async (id: number) => {
    setIsSaving(true);
    try {
      await deleteRestaurantMenuItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      cachedMenuItems = (cachedMenuItems || []).filter((i) => i.id !== id);
      toast.success("Menu item deleted successfully");
    } catch (error) {
      console.error("Failed to delete menu item:", error);
      toast.error("Failed to delete menu item");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const toggleItemVisibility = useCallback(async (id: number, available: boolean) => {
    setIsSaving(true);
    try {
      const updatedItem = await updateRestaurantMenuItem(id, { available });
      setItems((prev) =>
        prev.map((i) => (i.id === id ? updatedItem : i))
      );
      cachedMenuItems = (cachedMenuItems || []).map((i) =>
        i.id === id ? updatedItem : i
      );
      toast.success(`Menu item ${available ? "enabled" : "disabled"}`);
      return updatedItem;
    } catch (error) {
      console.error("Failed to toggle menu item visibility:", error);
      toast.error("Failed to toggle menu item visibility");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    items,
    isLoading,
    isSaving,
    addMenuItem,
    updateMenuItem,
    removeMenuItem,
    toggleItemVisibility,
    refetch: loadMenuItems,
  };
};
