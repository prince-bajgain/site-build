import { getHomeFacilities } from "@/services/client/website-builder/home-facilities.api"
import { useQuery } from "@tanstack/react-query"

export const useGetHomeFacilities = ()=> {
    return useQuery({
        queryKey: ["homeFacilities"],
        queryFn: getHomeFacilities,
    })
}