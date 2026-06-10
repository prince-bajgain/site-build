import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

const RestaurantMenuItemSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  price: z.number(),
  type: z.string(),
  is_visible: z.boolean(),
  category: z.number(),
});

export type RestaurantMenuItem = z.infer<typeof RestaurantMenuItemSchema>;

type CreateMenuItemPayload = {
  name: string;
  price: number;
  type: string;
  category: number;
  is_visible?: boolean;
};

type UpdateMenuItemPayload = {
  name?: string;
  price?: number;
  type?: string;
  category?: number;
  is_visible?: boolean;
};

const parsePaginatedResponse = (raw: any) => {
  return {
    count: raw.count || 0,
    next: raw.next || null,
    previous: raw.previous || null,
    results: Array.isArray(raw.results) ? raw.results : [],
  };
};

export const getRestaurantMenuItems = async (): Promise<RestaurantMenuItem[]> => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE}`
  );
  const paginated = parsePaginatedResponse(response.data);
  return paginated.results.map((item: any) => RestaurantMenuItemSchema.parse(item));
};

export const getRestaurantMenuItemById = async (id: number): Promise<RestaurantMenuItem> => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE}${id}/`
  );
  return RestaurantMenuItemSchema.parse(response.data);
};

export const getMenuItemsByCategory = async (categorySlug: string): Promise<RestaurantMenuItem> => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE}${categorySlug}/from-category/`
  );
  return RestaurantMenuItemSchema.parse(response.data);
};

export const createRestaurantMenuItem = async (payload: CreateMenuItemPayload): Promise<RestaurantMenuItem> => {
  const response = await apiClient.post(
    API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE,
    payload
  );
  return RestaurantMenuItemSchema.parse(response.data);
};

export const updateRestaurantMenuItem = async (
  id: number,
  payload: UpdateMenuItemPayload
): Promise<RestaurantMenuItem> => {
  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE}${id}/`,
    payload
  );
  return RestaurantMenuItemSchema.parse(response.data);
};

export const deleteRestaurantMenuItem = async (id: number): Promise<void> => {
  await apiClient.delete(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE}${id}/`
  );
};

export type RestaurantDashboardStats = {
  total_categories: number;
  total_items: number;
  veg_items: number;
  non_veg_items: number;
};

export const getRestaurantDashboardStats = async (): Promise<RestaurantDashboardStats> => {
  const response = await apiClient.get(
    API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_DASHBOARD_DATA
  );
  return response.data.data;
};

