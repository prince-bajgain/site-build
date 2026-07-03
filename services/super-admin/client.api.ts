import apiClient from "../axios-api-client";
import {
  ClientResponseSchema,
  ClientCreatePayload,
  UpdateCustomerPayload,
} from "@/schema/super-admin/client.schema";

//GET CLIENT
export const getClient = async (
  page = 1,
  filters?: {
    search?: string
    template?: string
    created_at?: string
    start_date?: string
    end_date?: string
  }
) => {
  const params = new URLSearchParams({ page: String(page) })
  if (filters?.search) params.append("search", filters.search)
  if (filters?.template && filters.template !== "All") params.append("template", filters.template)
  if (filters?.created_at) params.append("created_at", filters.created_at)
  if (filters?.start_date) params.append("start_date", filters.start_date)
  if (filters?.end_date) params.append("end_date", filters.end_date)

  const res = await apiClient.get(`/api/v1/customer/client/?${params.toString()}`)
  return res.data
};

//CREATE CLIENT
export const createClient = async (payload: ClientCreatePayload) => {
  const res = await apiClient.post("/api/v1/customer/client/", payload);

  try {
    return ClientResponseSchema.parse(res.data);
  } catch (error) {
    // If schema validation fails, return the raw response data
    // This ensures the request doesn't fail even if response structure differs
    return res.data;
  }
};

//update client (edit client)
export const updateCustomer = async (
  id: number,
  payload: UpdateCustomerPayload,
) => {
  const formData = new FormData();
  const appendIfExists = (key: string, value: any) => {
    if (value !== undefined && value !== null && value !== "") {
      formData.append(key, String(value));
    }
  };

  if (payload.logo) {
    formData.append("logo", payload.logo);
  }

  appendIfExists("amount", payload.amount);
  appendIfExists("full_name", payload.full_name);
  appendIfExists("name", payload.name);

  appendIfExists("email", payload.email);

  appendIfExists("phone_number", payload.phone_number);

  appendIfExists("password", payload.password);
  appendIfExists("frontend_domain", payload.frontend_domain);
  appendIfExists("address", payload.address);
  appendIfExists("location", payload.location);

  appendIfExists("expire_date", payload.expire_date);
  appendIfExists("planning", payload.planning);

  if (payload.is_active !== undefined) {
    formData.append("is_active", String(payload.is_active));
  }

  appendIfExists("template", payload.template);

  const response = await apiClient.patch(
    `/api/v1/customer/client/${id}/update-organization-info/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return response.data;
};

//DELETE CLIENT
export const deleteClient = async (id: number) => {
  const res = await apiClient.delete(`/api/v1/customer/client/${id}/`);

  return res.data;
};
