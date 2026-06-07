"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchRestaurantMenu,
  fetchRestaurantMenuByCategory,
} from "@/store/features/template/menu-resturant-slice";

export const useCommonMenuAndRestaurantPageData = (categorySlug?: string) => {
  const dispatch = useAppDispatch();

  const restaurantMenuData = useAppSelector(
    (state) => state.restaurantMenuSlice
  );

  useEffect(() => {
    if (
      restaurantMenuData.menu_items.length === 0 &&
      restaurantMenuData.menuStatus === "idle"
    ) {
      dispatch(fetchRestaurantMenu());
    }
  }, [
    dispatch,
    restaurantMenuData.menu_items.length,
    restaurantMenuData.menuStatus,
  ]);

  const fetchMenu = (category?: string) => {
    if (category) {
      dispatch(fetchRestaurantMenuByCategory(category));
    } else {
      dispatch(fetchRestaurantMenu());
    }
  };

  return {
    restaurantMenuData,
    menuItemsByCategory: restaurantMenuData.menu_items_by_category,
    error: restaurantMenuData.error,
    fetchMenu,
  };
};