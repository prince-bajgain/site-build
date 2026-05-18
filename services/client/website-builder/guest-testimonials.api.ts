import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { appendCompressedImage } from "@/lib/image-upload";

export type GuestTestimonialApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  image: string | null;
  is_visible: boolean;
};

export type CreateGuestTestimonialPayload = {
  name: string;
  description: string;
  image?: File | null;
  is_visible?: boolean;
};

export type UpdateGuestTestimonialPayload = {
  name?: string;
  description?: string;
  image?: File | null;
  is_visible?: boolean;
};

export const getGuestTestimonials = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE);
  return response.data as GuestTestimonialApiItem[];
};

export const getGuestTestimonialById = async (id: number | string) => {
  const response = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE}${id}/`);
  return response.data as GuestTestimonialApiItem;
};

export const createGuestTestimonial = async (payload: CreateGuestTestimonialPayload) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("is_visible", payload.is_visible === false ? "False" : "True");
  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data as GuestTestimonialApiItem;
};

export const updateGuestTestimonial = async (
  id: number | string,
  payload: UpdateGuestTestimonialPayload,
) => {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }

  if (payload.description !== undefined) {
    formData.append("description", payload.description);
  }

  if (payload.is_visible !== undefined) {
    formData.append("is_visible", payload.is_visible ? "True" : "False");
  }

  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE}${id}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data as GuestTestimonialApiItem;
};

export const deleteGuestTestimonial = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.GUEST_TESTIMONIAL_BASE}${id}/`);
};
