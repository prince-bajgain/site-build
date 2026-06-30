
import apiClient from "@/services/axios-api-client";
import { MenuCategoryListSchema, MenuItemsResponseSchema } from "@/schema/public/menu";

//Menu Categories
export const getMenuCategories = async () => {
  const res = await apiClient.get("/api/v1/public/menu-category/");

  return MenuCategoryListSchema.parse(res.data);
};

//Menu Items
export const getMenuItems = async (
  page = 1,
  pageSize = 50
) => {
  const res = await apiClient.get("/api/v1/public/menu-items/", {
    params: {
      page,
      page_size: pageSize,
    },
  });

  return MenuItemsResponseSchema.parse(res.data);
};