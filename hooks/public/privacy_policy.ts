
import { useQuery } from "@tanstack/react-query";
import { getPrivacyPolicy } from "@/services/public/privacy_policy";

export const usePrivacyPolicy = () => {
  return useQuery({
    queryKey: ["privacy-policy"],
    queryFn: getPrivacyPolicy,
  });
};