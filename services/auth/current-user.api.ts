import { API_BASE_URL } from "@/services/api.endpoint";
import axiosWithAuth from "@/services/axios-with-auth";

export const getCurrentUserInfo = async () => {
    const response = await axiosWithAuth.get(
        `${API_BASE_URL}/auth/get-current-user-info/`
    );
    return response.data;
};
