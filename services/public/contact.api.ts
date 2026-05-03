import apiClient from "@/services/axios-api-client";
import { ContactInfoResponseSchema, ContactMessageSchema, CreateContactMessage } from "@/schema/public/contact";

// Get contact info
export const getContactInfo = async () => {
    const res = await apiClient.get(
        "/api/v1/public/contact-info/get/"
    );

    return ContactInfoResponseSchema.parse(res.data);
};

// Create contact message
export const createContactMessage = async (
  payload: CreateContactMessage
) => {
  const res = await apiClient.post(
    "/api/v1/public/contact-message/",
    payload
  );

  return ContactMessageSchema.parse(res.data);
};