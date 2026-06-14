import { BannerSchema } from "@/schema/public/banner";
import API_ENDPOINTS from "../api.config";
import apiClient from "../axios-api-client";

export const getBanners = async () => {
    const res = await apiClient.get(API_ENDPOINTS.BANNER.GET_ALL_BANNERS);
    const parsedData = BannerSchema.parse(res.data.data);
    
    return parsedData;
}