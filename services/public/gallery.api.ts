import apiClient from "../axios-api-client";
import {
  GalleryResponseSchema,
  GalleryByCategoryResponseSchema,
  GalleryCategoryListSchema,
  GalleryCategorySchema,
} from "@/schema/public/gallery";

// GET ALL GALLERIES
export const getGalleries = async (page = 1) => {
  const res = await apiClient.get(
    `/api/v1/public/gallery-image/?page=${page}`
  );

  return GalleryResponseSchema.parse(res.data);
};

// Gallery Categories
export const getGalleryCategories = async () => {
  const res = await apiClient.get(
    "/api/v1/public/gallery-category/"
  );

  return GalleryCategoryListSchema.parse(res.data);
};

// Category by slug
export const getGalleryCategoryBySlug = async (
  slug: string
) => {
  const res = await apiClient.get(
    `/api/v1/public/gallery-category/${slug}/`
  );

  return GalleryCategorySchema.parse(res.data);
};

// Galleries By Category
export const getGalleriesByCategory = async (
  slug: string,
  page = 1
) => {
  const res = await apiClient.get(
    `/api/v1/public/gallery-image/${slug}/from-category/?page=${page}`
  );

  return GalleryByCategoryResponseSchema.parse(res.data);
};