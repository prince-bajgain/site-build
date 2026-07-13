import apiClient from "@/services/axios-api-client";
import { ThemeSettingsSchema } from "@/schema/client/configure-theme/theme.schema";
import { ApiThemeConfig } from "@/components/client/configure-theme/types";
import API_ENDPOINTS from "@/services/api.config";

export const getThemeSettings = async () => {
    try {
        const response = await apiClient.get(`${API_ENDPOINTS.THEME.GET_THEME_SETTINGS}`);
        return ThemeSettingsSchema.parse(response.data.data);
    } catch (error) { 
        console.error("Error fetching theme settings:", error);
        throw error;
    }       
};

export const updateThemeSettings = async (settings: ApiThemeConfig) => {
    try {
        const response = await apiClient.patch(`${API_ENDPOINTS.THEME.UPDATE_THEME_SETTINGS}`, settings);
        return ThemeSettingsSchema.parse(response.data.data);
    } catch (error) {
        console.error("Error updating theme settings:", error);
        throw error;
    }
};

export const setDefaultTheme = async () => {
    try {
        const response = await apiClient.post(`${API_ENDPOINTS.THEME.SET_DEFAULT_THEME}`);
    } catch (error) {
        console.error("Error setting the theme to default.", error);
        throw error;
    }
}