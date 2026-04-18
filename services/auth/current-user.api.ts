import axiosWithAuth from "@/services/axios-with-auth";
import API_ENDPOINTS from "@/services/api.config";

export const getCurrentUserInfo = async () => {
    const response = await axiosWithAuth.get(API_ENDPOINTS.AUTH.CURRENT_USER_INFO);
    return response.data;
};
