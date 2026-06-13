import {useQuery} from "@tanstack/react-query";
import { getBanners } from "@/services/public/banner.api";

// Get Banners
export const useBanners = () => {
    return useQuery({
        queryKey: ["banners"],
        queryFn: getBanners,
        staleTime: Infinity,
    });
}
