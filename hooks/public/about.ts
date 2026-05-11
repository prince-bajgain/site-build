import { useQuery } from "@tanstack/react-query";
import { getAboutUs, getCoreValues, getTeams } from "@/services/public/about.api";

//Get About_Us
export const useAboutUs = (domain?:string) => {
    return useQuery({
        queryKey: ["aboutus", domain],
        queryFn: () => getAboutUs(domain),
        // retry:1
    });
};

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