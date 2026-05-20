// client.api.ts
import apiClient from "../axios-api-client";
import { ClientResponseSchema, ClientCreatePayload, UpdateCustomerPayload } from "@/schema/super-admin/client.schema";

/* GET */
export const getClient = async () => {
  const res = await apiClient.get("/api/v1/customer/client/");
  console.log("res",res.data);
  
  return ClientResponseSchema.parse(res.data);
};

/* CREATE */
export const createClient = async (payload: ClientCreatePayload) => {
  const res = await apiClient.post("/api/v1/customer/client/", payload);
  return ClientResponseSchema.parse(res.data);
};

/* UPDATE */
export const updateCustomer = async (
  id: number,
  payload: UpdateCustomerPayload
) => {
  const formData = new FormData()

  if (payload.logo) {
    formData.append("logo", payload.logo)
  }

  formData.append("amount", payload.amount)
  formData.append("full_name", payload.full_name)
  formData.append("email", payload.email)
  formData.append("phone", payload.phone)
  formData.append("password", payload.password)
  formData.append("address", payload.address)
  formData.append("location", payload.location)
  formData.append("expire_date", payload.expire_date)
  formData.append("is_active", String(payload.is_active))
  formData.append("template", String(payload.template))



  const response = await apiClient.patch(
    `/api/v1/customer/client/${id}/update-organization-info/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  )

  return response.data
}


/* DELETE */
export const deleteClient = async (id: number) => {
  const res = await apiClient.delete(`/api/v1/customer/client/${id}/`);
  return res.data;
};