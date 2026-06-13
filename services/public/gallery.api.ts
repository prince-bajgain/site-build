import apiClient from "../axios-api-client";
import { GalleryByCategoryResponseSchema, GalleryCategoryListSchema, GalleryCategorySchema, GalleryResponseSchema,resultschema } from "@/schema/public/gallery";

// GET all galleries
export const getGalleries = async () => {
  const res = await apiClient.get("/api/v1/public/gallery-image/");
  console.log("Our Gallery:", res.data?.results);
  const parsedData = resultschema.parse(res.data?.results);
  console.log("Parsed Gallery Data:", parsedData);

  return parsedData;
  // return res.data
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

// GET GALLERIES BY CATEGORY
export const getGalleriesByCategory = async (slug: string) => {
  const res = await apiClient.get(
    `/api/v1/public/gallery-image/${slug}/from-category/`
  );

  return GalleryByCategoryResponseSchema.parse(res.data);
};
