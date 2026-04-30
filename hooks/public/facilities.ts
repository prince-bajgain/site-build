import { useQuery } from "@tanstack/react-query";
import { getFacilities } from "@/services/public/facilities.api";

export const useGetFacilities = () => {
  return useQuery({
    queryKey: ["facilities"],
    queryFn: getFacilities,
  });
};