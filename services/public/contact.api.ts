import apiClient from "@/services/axios-api-client";
import { ContactInfoResponseSchema } from "@/schema/public/contact";

export const getContactInfo = async () => {
    const res = await apiClient.get(
        "/api/v1/public/contact-info/get/"
    );

    return ContactInfoResponseSchema.parse(res.data);
};