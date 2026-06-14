
import { ContactMessagesSchema } from "@/schema/client/dashboard/contact-message.schema";
import API_ENDPOINTS from "@/services/api.config"
import apiClient from "@/services/axios-api-client"

export const getContactMessages = async ()=>{
    const res = await apiClient.get(API_ENDPOINTS.CONTACT_MESSAGES.GET_CONTACT_MESSAGES);
    const parsedData = ContactMessagesSchema.parse(res.data);
    return parsedData;
    
}