import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { z } from "zod";

const CoreValueSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  description: z.string(),
  is_visible: z.boolean(),
});

const CoreValuesListSchema = z.array(CoreValueSchema);

export type CoreValue = z.infer<typeof CoreValueSchema>;

type CreateCoreValuePayload = {
  name: string;
  description: string;
  is_visible?: boolean;
};

type UpdateCoreValuePayload = {
  name?: string;
  description?: string;
  is_visible?: boolean;
};

const parseCoreValuesResponse = (raw: unknown): CoreValue[] => {
  return CoreValuesListSchema.parse(Array.isArray(raw) ? raw : []);
};

const parseCoreValueResponse = (raw: unknown): CoreValue => {
  return CoreValueSchema.parse(raw);
};

export const getCoreValues = async (): Promise<CoreValue[]> => {
  const response = await apiClient.get(
    API_ENDPOINTS.WEBSITE_BUILDER.CORE_VALUES_BASE
  );
  return parseCoreValuesResponse(response.data);
};

export const getCoreValueById = async (id: number): Promise<CoreValue> => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.CORE_VALUES_BASE}${id}/`
  );
  return parseCoreValueResponse(response.data);
};

// export const createCoreValue = async (
//   payload: CreateCoreValuePayload
// ): Promise<CoreValue> => {
//   const response = await apiClient.post(
//     API_ENDPOINTS.WEBSITE_BUILDER.CORE_VALUES_BASE,
//     payload
//   );
//   return parseCoreValueResponse(response.data);
// };

export const createCoreValue = async (payload: CreateCoreValuePayload) => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("is_visible", payload.is_visible === false ? "False" : "True");

  const response = await apiClient.post(API_ENDPOINTS.WEBSITE_BUILDER.CORE_VALUES_BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return parseCoreValueResponse(response.data);
};


export const updateCoreValue = async (
  id: number,
  payload: UpdateCoreValuePayload
): Promise<CoreValue> => {
  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.CORE_VALUES_BASE}${id}/`,
    payload
  );
  return parseCoreValueResponse(response.data);
};

export const deleteCoreValue = async (id: number): Promise<void> => {
  await apiClient.delete(
    `${API_ENDPOINTS.WEBSITE_BUILDER.CORE_VALUES_BASE}${id}/`
  );
};
