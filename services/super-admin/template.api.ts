import apiClient from "@/services/axios-api-client";
import { appendCompressedImage } from "@/lib/image-upload";
import { templateSchema, templatesSchema } from "@/schema/super-admin/template.schema";

//Create Template
export interface CreateTemplatePayload {
  name: string;
  content: string;
  image?: File;
  is_active?: boolean;
  unique_identifier?: string;
  version?: string;
}

export const createTemplate = async (payload: CreateTemplatePayload) => {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("content", payload.content);

  await appendCompressedImage(formData, "image", payload.image);
  if (payload.is_active !== undefined) {
    formData.append("is_active", String(payload.is_active));
  }
  if (payload.version) formData.append("version", payload.version);
  if (payload.unique_identifier) formData.append("unique_identifier", payload.unique_identifier);
  const res = await apiClient.post(
    "/api/v1/template/templates/",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return templateSchema.parse(res.data);
};

//Get Templates
export const getTemplates = async () => {
  const res = await apiClient.get("/api/v1/template/templates/");
  // Extract results from paginated response
  const data = res.data.results || res.data;
  return templatesSchema.parse(data);
};


//Update Template
export interface UpdateTemplatePayload {
  name?: string;
  content?: string;
  image?: File;
  is_active?: boolean;
  version?: string;
}

export const updateTemplate = async (
  slug: string,
  payload: UpdateTemplatePayload
) => {
  const formData = new FormData();

  if (payload.name) formData.append("name", payload.name);
  if (payload.content) formData.append("content", payload.content);
  if (payload.version) formData.append("version", payload.version);
  if (payload.is_active !== undefined) {
    formData.append("is_active", String(payload.is_active));
  }
  await appendCompressedImage(formData, "image", payload.image);

  const res = await apiClient.patch(
    `/api/v1/template/templates/${slug}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return templateSchema.parse(res.data);
};

//Delete Template
export const deleteTemplate = async (slug: string) => {
  console.log("Attempting to delete template with slug:", slug)
  try {
    const res = await apiClient.delete(`/api/v1/template/templates/${slug}/`);
    console.log("Delete response:", res.data)
    return res.data;
  } catch (error) {
    console.error("Delete API error:", error)
    throw error
  }
};