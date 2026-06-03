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

  const { status, error } = restaurantMenuData;

  useEffect(() => {
    if (status === "idle" || status === "failed") {
      dispatch(fetchRestaurantMenu());
      dispatch(fetchRestaurantMenuCategories());
    }
  }, [dispatch, status]);

  return {
    restaurantMenuData,
    status,
    error,
  };
};