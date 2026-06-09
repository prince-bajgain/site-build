

import { getFacilitiesPage } from "@/services/public/facilities.api";
import { useQuery } from "@tanstack/react-query";


export const useFacilitiesPage = () => {
  return useQuery({
    queryKey: ["facilities-page"],
    queryFn: getFacilitiesPage,
  });
};
