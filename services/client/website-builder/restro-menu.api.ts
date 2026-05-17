import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

const RestaurantMenuItemSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  dish_name: z.string(),
  price: z.string(),
  types: z.array(z.string()),
  categories: z.array(z.string()),
  available: z.boolean(),
});

const RestaurantMenuItemsListSchema = z.array(RestaurantMenuItemSchema);

export type RestaurantMenuItem = z.infer<typeof RestaurantMenuItemSchema>;

type CreateMenuItemPayload = {
  dish_name: string;
  price: string;
  types: string[];
  categories: string[];
  available?: boolean;
};

type UpdateMenuItemPayload = {
  dish_name?: string;
  price?: string;
  types?: string[];
  categories?: string[];
  available?: boolean;
};

const parseRestaurantMenuItemsResponse = (raw: unknown): RestaurantMenuItem[] => {
  return RestaurantMenuItemsListSchema.parse(Array.isArray(raw) ? raw : []);
};

const parseRestaurantMenuItemResponse = (raw: unknown): RestaurantMenuItem => {
  return RestaurantMenuItemSchema.parse(raw);
};

export const getRestaurantMenuItems = async (): Promise<RestaurantMenuItem[]> => {
  const response = await apiClient.get(
    API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE
  );
  return parseRestaurantMenuItemsResponse(response.data);
};

export const getRestaurantMenuItemById = async (id: number): Promise<RestaurantMenuItem> => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE}${id}/`
  );
  return parseRestaurantMenuItemResponse(response.data);
};

export const createRestaurantMenuItem = async (payload: CreateMenuItemPayload): Promise<RestaurantMenuItem> => {
  const response = await apiClient.post(
    API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE,
    payload
  );
  return parseRestaurantMenuItemResponse(response.data);
};

export const updateRestaurantMenuItem = async (
  id: number,
  payload: UpdateMenuItemPayload
): Promise<RestaurantMenuItem> => {
  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE}${id}/`,
    payload
  );
  return parseRestaurantMenuItemResponse(response.data);
};

export const deleteRestaurantMenuItem = async (id: number): Promise<void> => {
  await apiClient.delete(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_BASE}${id}/`
  );
};
