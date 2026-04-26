import { useQuery } from "@tanstack/react-query";
import { getFacilities } from "@/services/public/facilities.api";

export const useFacilities = () => {
  return useQuery({
    queryKey: ["facilities"],
    queryFn: getFacilities,
    staleTime: 1000 * 60 * 5,
  });
};