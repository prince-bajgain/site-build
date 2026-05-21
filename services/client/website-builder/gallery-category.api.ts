import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

const GalleryCategorySchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  slug: z.string(),
});

const GalleryCategoryListSchema = z.array(GalleryCategorySchema);

export type GalleryCategory = z.infer<typeof GalleryCategorySchema>;

type CreateCategoryPayload = {
  name: string;
};

type UpdateCategoryPayload = {
  name?: string;
};

const parseGalleryCategoriesResponse = (raw: unknown): GalleryCategory[] => {
  return GalleryCategoryListSchema.parse(Array.isArray(raw) ? raw : []);
};

const parseGalleryCategoryResponse = (raw: unknown): GalleryCategory => {
  return GalleryCategorySchema.parse(raw);
};

export const getGalleryCategories = async (): Promise<GalleryCategory[]> => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_CATEGORY_BASE);
  return parseGalleryCategoriesResponse(response.data);
};

export const getGalleryCategoryBySlug = async (slug: string): Promise<GalleryCategory> => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_CATEGORY_BASE}${slug}/`
  );
  return parseGalleryCategoryResponse(response.data);
};

export const createGalleryCategory = async (
  payload: CreateCategoryPayload
): Promise<GalleryCategory> => {
  const response = await apiClient.post(
    API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_CATEGORY_BASE,
    payload
  );
  return parseGalleryCategoryResponse(response.data);
};

export const updateGalleryCategory = async (
  slug: string,
  payload: UpdateCategoryPayload
): Promise<GalleryCategory> => {
  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_CATEGORY_BASE}${slug}/`,
    payload
  );
  return parseGalleryCategoryResponse(response.data);
};

export const deleteGalleryCategory = async (slug: string): Promise<void> => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_CATEGORY_BASE}${slug}/`);
};