import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

const RestaurantCategorySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});

const RestaurantCategoriesListSchema = z.array(RestaurantCategorySchema);

export type RestaurantCategory = z.infer<typeof RestaurantCategorySchema>;

type CreateCategoryPayload = {
  name: string;
};

type UpdateCategoryPayload = {
  name?: string;
};

const parseRestaurantCategoriesResponse = (raw: unknown): RestaurantCategory[] => {
  return RestaurantCategoriesListSchema.parse(Array.isArray(raw) ? raw : []);
};

const parseRestaurantCategoryResponse = (raw: unknown): RestaurantCategory => {
  return RestaurantCategorySchema.parse(raw);
};

export const getRestaurantCategories = async (): Promise<RestaurantCategory[]> => {
  const response = await apiClient.get(
    API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_CATEGORY_BASE
  );
  return parseRestaurantCategoriesResponse(response.data);
};

export const getRestaurantCategoryBySlug = async (slug: string): Promise<RestaurantCategory> => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_CATEGORY_BASE}${slug}/`
  );
  return parseRestaurantCategoryResponse(response.data);
};

export const createRestaurantCategory = async (payload: CreateCategoryPayload): Promise<RestaurantCategory> => {
  const response = await apiClient.post(
    API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_CATEGORY_BASE,
    payload
  );
  return parseRestaurantCategoryResponse(response.data);
};

export const updateRestaurantCategory = async (
  slug: string,
  payload: UpdateCategoryPayload
): Promise<RestaurantCategory> => {
  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_CATEGORY_BASE}${slug}/`,
    payload
  );
  return parseRestaurantCategoryResponse(response.data);
};

export const deleteRestaurantCategory = async (slug: string): Promise<void> => {
  await apiClient.delete(
    `${API_ENDPOINTS.WEBSITE_BUILDER.RESTAURANT_MENU_CATEGORY_BASE}${slug}/`
  );
};
