"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchRestaurantMenu,
  fetchRestaurantMenuCategories,
} from "@/store/features/template/menu-resturant-slice";

export const useCommonMenuAndRestaurantPageData = () => {
  const dispatch = useAppDispatch();

  const restaurantMenuData = useAppSelector(
    (state) => state.restaurantMenuSlice
  );

  const { error, menuStatus, categoryStatus } = restaurantMenuData;

  const isLoading =
    menuStatus === "loading" || categoryStatus === "loading";

  useEffect(() => {
    if (
      restaurantMenuData.menu_items.length === 0 &&
      restaurantMenuData.menuStatus === "idle"
    ) {
      dispatch(fetchRestaurantMenu());
    }

    if (
      restaurantMenuData.menu_categories.length === 0 &&
      restaurantMenuData.categoryStatus === "idle"
    ) {
      dispatch(fetchRestaurantMenuCategories());
    }
  }, [
    dispatch,
    restaurantMenuData.menu_items.length,
    restaurantMenuData.menu_categories.length,
    restaurantMenuData.menuStatus,
    restaurantMenuData.categoryStatus,
  ]);

  return {
    restaurantMenuData,
    resturantMenuCategoryList: restaurantMenuData?.menu_categories,
    error,
    isLoading,
  };
};