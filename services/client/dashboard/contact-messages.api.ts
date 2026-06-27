
import { ContactMessagesSchema } from "@/schema/client/dashboard/contact-message.schema";
import API_ENDPOINTS from "@/services/api.config"
import apiClient from "@/services/axios-api-client"

type GetContactMessagesParams = {
    page_size: number,
    search: string,
}

export const getContactMessages = async (params?: GetContactMessagesParams)=>{
    const res = await apiClient.get(API_ENDPOINTS.CONTACT_MESSAGES.GET_CONTACT_MESSAGES,{
        params
    });
    const parsedData = ContactMessagesSchema.parse(res.data);
    return parsedData;
    
}