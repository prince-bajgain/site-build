import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { SeoSettingsSchema } from "@/schema/client/seo/seo.schema";
import { appendCompressedImage } from "@/lib/image-upload";

export type UpdateSeoSettingsPayload= {
  name: string;
  logo: File | null;
  favicon: File | null;
  meta_description: string;
  meta_title: string,
  meta_keywords: string,
};

export const getSeoSettings = async () => {
    try {
        const response = await apiClient.get(`${API_ENDPOINTS.SEO.GET_SEO_SETTINGS}`);
        return SeoSettingsSchema.parse(response.data.data);
    } catch (error) { 
        console.error("Error fetching seo settings:", error);
        throw error;
    }       
};

export const updateSeoSetings = async (payload: UpdateSeoSettingsPayload) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("meta_title", payload.meta_title);
  formData.append("meta_description", payload.meta_description);
  formData.append("meta_keywords", payload.meta_keywords);
  await appendCompressedImage(formData, "logo", payload.logo);
  await appendCompressedImage(formData, "favicon", payload.favicon);

  const response = await apiClient.patch(API_ENDPOINTS.SEO.UPDATE_SEO_SETTINGS, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return SeoSettingsSchema.parse(response.data.data)
};