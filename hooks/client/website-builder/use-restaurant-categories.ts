"use client";

import { useCallback } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getRestaurantCategories,
  createRestaurantCategory,
  updateRestaurantCategory,
  deleteRestaurantCategory,
  type RestaurantCategory,
} from "@/services/client/website-builder/restro-category.api";
import { restaurantMenuKeys } from "@/hooks/client/website-builder/use-restaurant-menu-items";

export const useRestaurantCategories = (enabled: boolean = true) => {
  const queryClient = useQueryClient();

  // Same query key as the categories query inside useRestaurantMenuItems —
  // one shared cache entry, no custom window events needed to sync them.
  const categoriesQuery = useQuery({
    queryKey: restaurantMenuKeys.categories(),
    queryFn: getRestaurantCategories,
    enabled,
    staleTime: 5 * 60 * 1000,
  });

  const categories: RestaurantCategory[] = categoriesQuery.data ?? [];

  const invalidate = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: restaurantMenuKeys.categories() });
    // menu rows display category.name via getCategoryName(item.category),
    // so a rename should refresh items too.
    queryClient.invalidateQueries({ queryKey: restaurantMenuKeys.items() });
  }, [queryClient]);

  const addMutation = useMutation({
    mutationFn: (name: string) => createRestaurantCategory({ name }),
    onSuccess: (newCategory) => {
      queryClient.setQueryData<RestaurantCategory[]>(
        restaurantMenuKeys.categories(),
        (prev) => [newCategory, ...(prev ?? [])]
      );
      invalidate();
      toast.success("Category added successfully");
    },
    onError: (error) => {
      console.error("Failed to create category:", error);
      toast.error("Failed to create category");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ slug, name }: { slug: string; name: string }) =>
      updateRestaurantCategory(slug, { name }),
    onSuccess: (updatedCategory, { slug }) => {
      queryClient.setQueryData<RestaurantCategory[]>(
        restaurantMenuKeys.categories(),
        (prev) =>
          (prev ?? []).map((cat) => (cat.slug === slug ? updatedCategory : cat))
      );
      invalidate();
      toast.success("Category updated successfully");
    },
    onError: (error) => {
      console.error("Failed to update category:", error);
      toast.error("Failed to update category");
    },
  });

  const removeMutation = useMutation({
    mutationFn: (slug: string) => deleteRestaurantCategory(slug),
    onSuccess: (_data, slug) => {
      queryClient.setQueryData<RestaurantCategory[]>(
        restaurantMenuKeys.categories(),
        (prev) => (prev ?? []).filter((cat) => cat.slug !== slug)
      );
      invalidate();
      toast.success("Category deleted successfully");
    },
    onError: (error) => {
      console.error("Failed to delete category:", error);
      toast.error("Failed to delete category");
    },
  });

  const addCategory = useCallback(
    (name: string) => addMutation.mutateAsync(name),
    [addMutation]
  );

  const updateCategory = useCallback(
    (slug: string, name: string) => updateMutation.mutateAsync({ slug, name }),
    [updateMutation]
  );

  const removeCategory = useCallback(
    (slug: string) => removeMutation.mutateAsync(slug),
    [removeMutation]
  );

  return {
    categories,
    isLoading: categoriesQuery.isLoading && !categoriesQuery.data,
    isSaving:
      addMutation.isPending || updateMutation.isPending || removeMutation.isPending,
    addCategory,
    updateCategory,
    removeCategory,
    refetch: categoriesQuery.refetch,
  };
};