// client.api.ts
import apiClient from "../axios-api-client";
import { ClientResponseSchema, ClientCreatePayload } from "@/schema/super-admin/client.schema";

/* GET */
export const getClient = async () => {
  const res = await apiClient.get("/api/v1/customer/client/");
  return ClientResponseSchema.parse(res.data);
};

/* CREATE */
export const createClient = async (payload: ClientCreatePayload) => {
  const res = await apiClient.post("/api/v1/customer/client/", payload);
  return ClientResponseSchema.parse(res.data);
};

/* UPDATE */
export const updateClient = async (
  id: number,
  payload: Partial<ClientCreatePayload>
) => {
  const res = await apiClient.patch(
    `/api/v1/customer/client/${id}/update-organization-info/`,
    payload
  );
  return ClientResponseSchema.parse(res.data);
};

/* DELETE */
export const deleteClient = async (id: number) => {
  const res = await apiClient.delete(`/api/v1/customer/client/${id}/`);
  return res.data;
};