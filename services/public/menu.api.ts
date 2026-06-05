
import apiClient from "@/services/axios-api-client";
import { MenuCategoryListSchema, MenuItemsResponseSchema } from "@/schema/public/menu";

//Menu Categories
export const getMenuCategories = async () => {
  const res = await apiClient.get("/api/v1/public/menu-category/");

  return MenuCategoryListSchema.parse(res.data);
};

//Menu Items
export const getMenuItems = async () => {
  const res = await apiClient.get("/api/v1/public/menu-items/");
  // console.log("getMenuItems",res.data);
  

  return MenuItemsResponseSchema.parse(res.data);
};