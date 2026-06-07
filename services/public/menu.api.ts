import apiClient from "@/services/axios-api-client";
import {
  MenuItemsByCategoryResponseSchema,
  MenuItemSchema,
} from "@/schema/public/menu";


// Menu Items
export const getMenuItems = async () => {
  const res = await apiClient.get("/api/v1/public/menu-items/");
  return MenuItemSchema.parse(res.data);
};

// Menu Items By Category
export const getMenuItemsByCategory = async (slug: string) => {
  const res = await apiClient.get(
    `/api/v1/public/menu-items/${slug}/from-category/`
  );
  return MenuItemsByCategoryResponseSchema.parse(res.data);
};