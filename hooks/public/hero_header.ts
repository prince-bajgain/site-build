import { getHeroHeader } from "@/services/public/hero_header.api";
import { useQuery } from "@tanstack/react-query";

export const useHeroHeader = () => {
    return useQuery({
        queryKey: ["hero-header"],
        queryFn: getHeroHeader,
    });
};