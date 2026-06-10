"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  getRestaurantMenuItems,
  createRestaurantMenuItem,
  updateRestaurantMenuItem,
  deleteRestaurantMenuItem,
  getRestaurantDashboardStats,
  type RestaurantMenuItem,
  type RestaurantDashboardStats,
} from "@/services/client/website-builder/restro-menu.api";
import { getRestaurantCategories } from "@/services/client/website-builder/restro-category.api";
import type { RestaurantCategory } from "@/services/client/website-builder/restro-category.api";

let cachedMenuItems: RestaurantMenuItem[] | null = null;
let cachedMenuItemsPromise: Promise<RestaurantMenuItem[]> | null = null;
let cachedCategories: RestaurantCategory[] | null = null;

const notifyMenuChanged = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("restaurant-menu-changed"));
  }
};

export const useRestaurantMenuItems = (enabled: boolean = true) => {
  const [items, setItems] = useState<RestaurantMenuItem[]>([]);
  const [categories, setCategories] = useState<RestaurantCategory[]>([]);
  const [stats, setStats] = useState<RestaurantDashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadData = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      // Load categories
      if (cachedCategories) {
        setCategories(cachedCategories);
      } else {
        const fetchedCategories = await getRestaurantCategories();
        cachedCategories = fetchedCategories;
        setCategories(fetchedCategories);
      }

      // Load menu items
      let fetchedItems: RestaurantMenuItem[];
      if (cachedMenuItems) {
        fetchedItems = cachedMenuItems;
      } else if (cachedMenuItemsPromise) {
        fetchedItems = await cachedMenuItemsPromise;
      } else {
        cachedMenuItemsPromise = getRestaurantMenuItems();
        fetchedItems = await cachedMenuItemsPromise;
        cachedMenuItemsPromise = null;
      }
      cachedMenuItems = fetchedItems;
      setItems(fetchedItems);

      // Load stats
      try {
        const dashboardStats = await getRestaurantDashboardStats();
        setStats(dashboardStats);
      } catch (err) {
        console.error("Failed to load restaurant dashboard stats:", err);
      }
    } catch (error) {
      cachedMenuItemsPromise = null;
      console.error("Failed to load restaurant menu items:", error);
      toast.error("Failed to load restaurant menu items");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  useEffect(() => {
    const handler = () => {
      cachedCategories = null;
      void loadData();
    }
    if (typeof window !== "undefined") {
      window.addEventListener("restaurant-categories-changed", handler)
      window.addEventListener("restaurant-menu-changed", handler)
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("restaurant-categories-changed", handler)
        window.removeEventListener("restaurant-menu-changed", handler)
      }
    }
  }, [loadData])

  const getCategoryName = useCallback((categoryId: number): string => {
    return categories.find((cat) => cat.id === categoryId)?.name || "Unknown";
  }, [categories]);

  const addMenuItem = useCallback(async (item: {
    name: string;
    price: number;
    type: string;
    category: number;
  }) => {
    setIsSaving(true);
    try {
      const newItem = await createRestaurantMenuItem({
        ...item,
        is_visible: true,
      });
      setItems((prev) => [newItem, ...prev]);
      cachedMenuItems = [newItem, ...(cachedMenuItems || [])];
      notifyMenuChanged();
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
      notifyMenuChanged();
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
      notifyMenuChanged();
      toast.success("Menu item deleted successfully");
    } catch (error) {
      console.error("Failed to delete menu item:", error);
      toast.error("Failed to delete menu item");
      throw error;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const toggleItemVisibility = useCallback(async (id: number, isVisible: boolean) => {
    setIsSaving(true);
    try {
      const updatedItem = await updateRestaurantMenuItem(id, { is_visible: isVisible });
      setItems((prev) =>
        prev.map((i) => (i.id === id ? updatedItem : i))
      );
      cachedMenuItems = (cachedMenuItems || []).map((i) =>
        i.id === id ? updatedItem : i
      );
      notifyMenuChanged();
      toast.success(`Menu item ${isVisible ? "enabled" : "disabled"}`);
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
    categories,
    stats,
    isLoading,
    isSaving,
    addMenuItem,
    updateMenuItem,
    removeMenuItem,
    toggleItemVisibility,
    getCategoryName,
    refetch: loadData,
  };
};
