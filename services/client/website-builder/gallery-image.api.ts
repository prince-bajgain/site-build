import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { IMAGE_BASE_URL } from "@/services/api.endpoint";
import { getBackendDomain } from "@/services/token-storage";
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

const normalizeOrigin = (value: string) => {
  const cleanedValue = value.trim().replace(/^\/+|\/+$/g, "");

  if (cleanedValue.startsWith("http://") || cleanedValue.startsWith("https://")) {
    return cleanedValue;
  }

  return `https://${cleanedValue}`;
};

const resolveGalleryImageUrl = (value: string | null | undefined) => {
  if (!value) return value ?? "";

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  const imageBaseUrl = IMAGE_BASE_URL || getBackendDomain();
  if (!imageBaseUrl) return value;

  const origin = normalizeOrigin(imageBaseUrl);
  const path = value.startsWith("/") ? value : `/${value}`;
  return new URL(path, `${origin}/`).toString();
};

const normalizeGalleryImage = (image: GalleryImage): GalleryImage => ({
  ...image,
  image: resolveGalleryImageUrl(image.image),
});

export const getGalleryImages = async (): Promise<GalleryImage[]> => {
  const res = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_IMAGE_BASE);
  const parsed = GalleryImagesListSchema.parse(res.data);
  return parsed.results.map(normalizeGalleryImage);
};

export const getGalleryImagesByCategorySlug = async (slug: string) => {
  const res = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_IMAGE_BASE}${slug}/from-category/`
  );
  const images = (res.data?.data?.data || []) as GalleryImage[];
  return images.map(normalizeGalleryImage);
};

export const createGalleryImage = async (form: FormData) => {
  const res = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_IMAGE_BASE, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return normalizeGalleryImage(GalleryImageSchema.parse(res.data));
};

export const deleteGalleryImage = async (id: number) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.GALLERY_IMAGE_BASE}${id}/`);
};
