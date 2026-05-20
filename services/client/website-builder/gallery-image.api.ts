import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

const GalleryImageSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string().nullable(),
  image: z.string(),
  category: z.number(),
});

const GalleryImagesListSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(GalleryImageSchema),
});

export type GalleryImage = z.infer<typeof GalleryImageSchema>;

export const getGalleryImages = async (): Promise<GalleryImage[]> => {
  const res = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_IMAGE_BASE);
  const parsed = GalleryImagesListSchema.parse(res.data);
  return parsed.results;
};

export const getGalleryImagesByCategorySlug = async (slug: string) => {
  const res = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_IMAGE_BASE}${slug}/from-category/`
  );
  // response shape: { status, data: { data: [...] } }
  return res.data?.data?.data || [];
};

export const createGalleryImage = async (form: FormData) => {
  const res = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_IMAGE_BASE, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return GalleryImageSchema.parse(res.data);
};

export const deleteGalleryImage = async (id: number) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_IMAGE_BASE}${id}/`);
};
