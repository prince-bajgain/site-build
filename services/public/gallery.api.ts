import apiClient from "../axios-api-client";
import { GalleryResponseSchema } from "@/schema/public/gallery";

// GET all galleries
export const getGalleries = async () => {
  const res = await apiClient.get("/api/v1/public/galleries/");
  return GalleryResponseSchema.parse(res.data);
};