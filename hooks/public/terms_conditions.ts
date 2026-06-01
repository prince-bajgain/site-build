import { useQuery } from "@tanstack/react-query";
import { getTermsAndConditions } from "@/services/public/terms_conditions";

export const useTermsAndConditions = () => {
  return useQuery({
    queryKey: ["terms-and-conditions"],
    queryFn: getTermsAndConditions,
  });
};