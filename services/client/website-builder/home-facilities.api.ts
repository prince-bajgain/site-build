
import { appendCompressedImage } from "@/lib/image-upload";
import { homeFacilitiesSchema, homeFacilitySchema } from "@/schema/client/website-builder/home-facilities-schema";
import API_ENDPOINTS from "@/services/api.config"
import apiClient from "@/services/axios-api-client"

type CreateHomeFacilityPayload = {
  name: string,
  image: File,
  is_visible: boolean,
}

type UpdateHomeFacilityPayload = {
  name: string,
  is_visible: boolean,
  image?: File | undefined,
}



export const getHomeFacilities = async () => {
  const res = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.HOME_FACILITIES_BASE}`);
  const parsedData = homeFacilitiesSchema.parse(res.data);
  return parsedData;
}

export const createHomeFacility = async (payload: CreateHomeFacilityPayload) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("is_visible", String(payload.is_visible));
  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.post(
    API_ENDPOINTS.WEBSITE_BUILDER.HOME_FACILITIES_BASE,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  const parsedResponseData = homeFacilitySchema.parse(response.data);

  return parsedResponseData;

}

export const updateHomeFacility = async (id: number | string, payload: UpdateHomeFacilityPayload) => {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name)
    formData.append("is_visible", String(payload.is_visible));
    if (payload.image && payload.image !== undefined) {
      await appendCompressedImage(formData, "image", payload.image);
    }

  }

  const response = await apiClient.patch(`${API_ENDPOINTS.WEBSITE_BUILDER.HOME_FACILITIES_BASE}${id}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  )

  const parsedResponseData = homeFacilitySchema.parse(response.data);

  return parsedResponseData;

}

export const deleteHomeFacility = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.HOME_FACILITIES_BASE}${id}/`);
};