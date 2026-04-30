import apiClient from "../axios-api-client";
import { GalleryCategoryListSchema, GalleryCategorySchema, GalleryResponseSchema } from "@/schema/public/gallery";

// GET all galleries
export const getGalleries = async () => {
  const res = await apiClient.get("/api/v1/public/gallery-image/");
  return GalleryResponseSchema.parse(res.data);
};

//Get Gallery Category
export const getGalleryCategories = async () => {
  const res = await apiClient.get(
    "/api/v1/public/gallery-category/"
  );

  return GalleryCategoryListSchema.parse(res.data);
};

// GET SPECIFIC BY SLUG
export const getGalleryCategoryBySlug = async (slug: string) => {
  const res = await apiClient.get(
    `/api/v1/public/gallery-category/${slug}/`
  );

  return GalleryCategorySchema.parse(res.data);
};
