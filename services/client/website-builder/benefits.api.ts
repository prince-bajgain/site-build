import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";

export type BenefitApiItem = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  is_visible: boolean;
};

export type CreateBenefitPayload = {
  name: string;
  description: string;
  is_visible?: boolean;
};

export type UpdateBenefitPayload = {
  name?: string;
  description?: string;
  is_visible?: boolean;
};

export const getBenefits = async () => {
  const response = await apiClient.get(API_ENDPOINTS.WEBSITE_BUILDER.BENEFITS_BASE);
  return response.data as BenefitApiItem[];
};

export const getBenefitById = async (id: number | string) => {
  const response = await apiClient.get(`${API_ENDPOINTS.WEBSITE_BUILDER.BENEFITS_BASE}${id}/`);
  return response.data as BenefitApiItem;
};

export const createBenefit = async (payload: CreateBenefitPayload) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("is_visible", payload.is_visible === false ? "False" : "True");

  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.BENEFITS_BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data as BenefitApiItem;
};

export const updateBenefit = async (
  id: number | string,
  payload: UpdateBenefitPayload,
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

  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.BENEFITS_BASE}${id}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data as BenefitApiItem;
};

export const deleteBenefit = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.WEBSITE_BUILDER.BENEFITS_BASE}${id}/`);
};
