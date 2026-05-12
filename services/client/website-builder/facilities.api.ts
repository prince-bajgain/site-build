import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { FacilitiesPageListSchema, type Facility } from "@/schema/public/facilities";
import { appendCompressedImage } from "@/lib/image-upload";

type FacilitiesResponse = {
  data?: unknown;
};

const parseFacilitiesResponse = (raw: unknown): Facility[] => {
  if (Array.isArray(raw)) {
    return FacilitiesPageListSchema.parse(raw);
  }

  const payload = raw && typeof raw === "object" ? (raw as FacilitiesResponse) : {};
  return FacilitiesPageListSchema.parse(payload.data ?? []);
};

const parseFacilityResponse = (raw: unknown): Facility => {
  const payload = raw && typeof raw === "object" ? (raw as FacilitiesResponse) : {};
  const data = payload?.data && typeof payload.data === "object"
    ? payload.data
    : payload;

  return FacilitiesPageListSchema.element.parse(data);
};

export type CreateFacilityPayload = {
  name: string;
  description: string;
  image: File;
  is_visible?: boolean;
};

export type UpdateFacilityPayload = {
  name?: string;
  description?: string;
  image?: File | null;
  is_visible?: boolean;
};

export const getFacilities = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.GET_FACILITIES);
  return parseFacilitiesResponse(response.data);
};

export const getFacilityById = async (id: number | string) => {
  const response = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.FACILITIES_BASE}${id}/`);
  return parseFacilityResponse(response.data);
};

export const createFacility = async (payload: CreateFacilityPayload) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("is_visible", String(payload.is_visible ?? true));
  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.post(
    API_ENDPOINTS.WEBSITE_BUILDER.FACILITIES_BASE,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return parseFacilityResponse(response.data);
};

export const updateFacility = async (
  id: number | string,
  payload: UpdateFacilityPayload,
) => {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }

  if (payload.description !== undefined) {
    formData.append("description", payload.description);
  }

  if (payload.is_visible !== undefined) {
    formData.append("is_visible", String(payload.is_visible));
  }

  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.FACILITIES_BASE}${id}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return parseFacilityResponse(response.data);
};

export const deleteFacility = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.FACILITIES_BASE}${id}/`);
};
