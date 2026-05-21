import apiClient from "../axios-api-client"
import {
  ClientResponseSchema,
  ClientsListResponseSchema,
  ClientCreatePayload,
  UpdateCustomerPayload,
} from "@/schema/super-admin/client.schema"

//
// ========================
// GET CLIENT
// ========================
//
export const getClient = async () => {
  const res = await apiClient.get("/api/v1/customer/client/")

  return res.data
}

//
// ========================
// CREATE CLIENT
// ========================
//
export const createClient = async (payload: ClientCreatePayload) => {
  const res = await apiClient.post(
    "/api/v1/customer/client/",
    payload
  )

  return ClientResponseSchema.parse(res.data)
}

//
// ========================
// UPDATE CLIENT (FIXED)
// ========================
//
export const updateCustomer = async (
  id: number,
  payload: UpdateCustomerPayload
) => {
  const formData = new FormData()

  // helper (prevents undefined bugs)
  const appendIfExists = (key: string, value: any) => {
    if (value !== undefined && value !== null && value !== "") {
      formData.append(key, String(value))
    }
  }

  if (payload.logo) {
    formData.append("logo", payload.logo)
  }

  appendIfExists("amount", payload.amount)
  appendIfExists("full_name", payload.full_name)
  appendIfExists("name", payload.name)

  appendIfExists("email", payload.email)

  // FIXED: phone_number (NOT phone)
  appendIfExists("phone_number", payload.phone_number)

  appendIfExists("password", payload.password)
  appendIfExists("address", payload.address)
  appendIfExists("location", payload.location)

  appendIfExists("expire_date", payload.expire_date)

  if (payload.is_active !== undefined) {
    formData.append("is_active", String(payload.is_active))
  }

  appendIfExists("template", payload.template)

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

//
// ========================
// DELETE CLIENT
// ========================
//
export const deleteClient = async (id: number) => {
  const res = await apiClient.delete(
    `/api/v1/customer/client/${id}/`
  )

  return res.data
}