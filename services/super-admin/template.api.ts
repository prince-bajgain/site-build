import apiClient from "@/lib/axios";
import { templateSchema, templatesSchema } from "@/schema/super-admin/template.schema";

//Create Template
export interface CreateTemplatePayload {
  name: string;
  content: string;
  image?: File;
  is_active?: boolean;
  version?: string;
}

export const createTemplate = async (payload: CreateTemplatePayload) => {
  const formData = new FormData();

  formData.append("name", payload.name);
  formData.append("content", payload.content);

  if (payload.image) {
    formData.append("image", payload.image);
  }

  if (payload.is_active !== undefined) {
    formData.append("is_active", String(payload.is_active));
  }

  if (payload.version) {
    formData.append("version", payload.version);
  }

  const res = await apiClient.post("/api/v1/template/templates/", formData, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("access_token")}`,
    }
  });

  return templateSchema.parse(res.data);
};

//Get Templates
export const getTemplates = async () => {
  const res = await apiClient.get("/api/v1/template/templates/");

  return templatesSchema.parse(res.data);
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
  if (payload.image) formData.append("image", payload.image);

  const res = await apiClient.patch(
    `/api/v1/template/templates/${slug}/`,
    formData
  );

  return templateSchema.parse(res.data);
};

//Delete Template
export const deleteTemplate = async (id: number) => {
  const res = await apiClient.delete(`/api/v1/template/templates/${id}/`);

  return res.data;
};