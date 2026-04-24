import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";

export const getCurrentUserInfo = async () => {
    const response = await apiClient.get(API_ENDPOINTS.AUTH.CURRENT_USER_INFO);
    return response.data;
};


export const getCurrentOrganization = async () => {
    const response = await apiClient.get(API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION);
    return response.data;
};
