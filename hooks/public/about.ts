import { useQuery } from "@tanstack/react-query";
import { getCoreValues, getTeams } from "@/services/public/about.api";

//Get_CoreValue
export const useCoreValues = () => {
    return useQuery({
        queryKey: ["core-values"],
        queryFn: getCoreValues,
    });
};

// Get teams hook
export const useTeams = () => {
    return useQuery({
        queryKey: ["teams"],
        queryFn: getTeams,
    });
};