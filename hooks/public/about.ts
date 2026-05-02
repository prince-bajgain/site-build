import { useQuery } from "@tanstack/react-query";
import { getTeams } from "@/services/public/about.api";

// Get teams hook
export const useTeams = () => {
    return useQuery({
        queryKey: ["teams"],
        queryFn: getTeams,
    });
};