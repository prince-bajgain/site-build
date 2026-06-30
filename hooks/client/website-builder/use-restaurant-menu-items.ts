"use client";

import { useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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

export const restaurantMenuKeys = {
  all: ["restaurant-menu"] as const,
  items: () => [...restaurantMenuKeys.all, "items"] as const,
  categories: () => [...restaurantMenuKeys.all, "categories"] as const,
  stats: () => [...restaurantMenuKeys.all, "stats"] as const,
};

export const useRestaurantMenuItems = (enabled: boolean = true) => {
  const queryClient = useQueryClient();

  const itemsQuery = useQuery({
    queryKey: restaurantMenuKeys.items(),
    queryFn: getRestaurantMenuItems,
    enabled,
    staleTime: 60 * 1000, // 1 min — avoids refetch flicker on remount
  });

  const categoriesQuery = useQuery({
    queryKey: restaurantMenuKeys.categories(),
    queryFn: getRestaurantCategories,
    enabled,
    staleTime: 5 * 60 * 1000, // categories change rarely
  });

  const statsQuery = useQuery({
    queryKey: restaurantMenuKeys.stats(),
    queryFn: getRestaurantDashboardStats,
    enabled,
    staleTime: 60 * 1000,
    retry: 1,
  });

  const items: RestaurantMenuItem[] = itemsQuery.data ?? [];
  const categories: RestaurantCategory[] = categoriesQuery.data ?? [];
  const stats: RestaurantDashboardStats | null = statsQuery.data ?? null;

  // Only block UI on the *initial* fetch with no cached data yet.
  const isLoading =
    (itemsQuery.isLoading && !itemsQuery.data) ||
    (categoriesQuery.isLoading && !categoriesQuery.data);

  const getCategoryName = useCallback(
    (categoryId: number): string => {
      return categories.find((cat) => cat.id === categoryId)?.name || "Unknown";
    },
    [categories]
  );

  const invalidateStats = () => {
    queryClient.invalidateQueries({ queryKey: restaurantMenuKeys.stats() });
  };

  const addMutation = useMutation({
    mutationFn: (item: { name: string; price: number; type: string; category: number }) =>
      createRestaurantMenuItem({ ...item, is_visible: true }),
    onSuccess: (newItem) => {
      queryClient.setQueryData<RestaurantMenuItem[]>(restaurantMenuKeys.items(), (prev) =>
        prev ? [newItem, ...prev] : [newItem]
      );
      invalidateStats();
      toast.success("Menu item added successfully");
    },
    onError: (error) => {
      console.error("Failed to create menu item:", error);
      toast.error("Failed to create menu item");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, item }: { id: number; item: Partial<RestaurantMenuItem> }) =>
      updateRestaurantMenuItem(id, item as any),
    onSuccess: (updatedItem) => {
      queryClient.setQueryData<RestaurantMenuItem[]>(restaurantMenuKeys.items(), (prev) =>
        (prev ?? []).map((i) => (i.id === updatedItem.id ? updatedItem : i))
      );
      invalidateStats();
      toast.success("Menu item updated successfully");
    },
    onError: (error) => {
      console.error("Failed to update menu item:", error);
      toast.error("Failed to update menu item");
    },
  });

  const removeMutation = useMutation({
    mutationFn: (id: number) => deleteRestaurantMenuItem(id),
    onSuccess: (_data, id) => {
      queryClient.setQueryData<RestaurantMenuItem[]>(restaurantMenuKeys.items(), (prev) =>
        (prev ?? []).filter((i) => i.id !== id)
      );
      invalidateStats();
      toast.success("Menu item deleted successfully");
    },
    onError: (error) => {
      console.error("Failed to delete menu item:", error);
      toast.error("Failed to delete menu item");
    },
  });

  const toggleVisibilityMutation = useMutation({
    mutationFn: ({ id, isVisible }: { id: number; isVisible: boolean }) =>
      updateRestaurantMenuItem(id, { is_visible: isVisible }),
    onMutate: async ({ id, isVisible }) => {
      // Optimistic update so the toggle switch feels instant.
      await queryClient.cancelQueries({ queryKey: restaurantMenuKeys.items() });
      const previous = queryClient.getQueryData<RestaurantMenuItem[]>(restaurantMenuKeys.items());
      queryClient.setQueryData<RestaurantMenuItem[]>(restaurantMenuKeys.items(), (prev) =>
        (prev ?? []).map((i) => (i.id === id ? { ...i, is_visible: isVisible } : i))
      );
      return { previous };
    },
    onError: (error, _vars, context) => {
      if (context?.previous) {
        queryClient.setQueryData(restaurantMenuKeys.items(), context.previous);
      }
      console.error("Failed to toggle menu item visibility:", error);
      toast.error("Failed to toggle menu item visibility");
    },
    onSuccess: (updatedItem, { isVisible }) => {
      queryClient.setQueryData<RestaurantMenuItem[]>(restaurantMenuKeys.items(), (prev) =>
        (prev ?? []).map((i) => (i.id === updatedItem.id ? updatedItem : i))
      );
      toast.success(`Menu item ${isVisible ? "enabled" : "disabled"}`);
    },
  });

  const addMenuItem = useCallback(
    (item: { name: string; price: number; type: string; category: number }) =>
      addMutation.mutateAsync(item),
    [addMutation]
  );

  const updateMenuItem = useCallback(
    (id: number, item: Partial<RestaurantMenuItem>) =>
      updateMutation.mutateAsync({ id, item }),
    [updateMutation]
  );

  const removeMenuItem = useCallback(
    (id: number) => removeMutation.mutateAsync(id),
    [removeMutation]
  );

  const toggleItemVisibility = useCallback(
    (id: number, isVisible: boolean) =>
      toggleVisibilityMutation.mutateAsync({ id, isVisible }),
    [toggleVisibilityMutation]
  );

  const refetch = useCallback(async () => {
    await Promise.all([
      itemsQuery.refetch(),
      categoriesQuery.refetch(),
      statsQuery.refetch(),
    ]);
  }, [itemsQuery, categoriesQuery, statsQuery]);

  return {
    items,
    categories,
    stats,
    isLoading,
    isSaving:
      addMutation.isPending ||
      updateMutation.isPending ||
      removeMutation.isPending ||
      toggleVisibilityMutation.isPending,
    addMenuItem,
    updateMenuItem,
    removeMenuItem,
    toggleItemVisibility,
    getCategoryName,
    refetch,
  };
};