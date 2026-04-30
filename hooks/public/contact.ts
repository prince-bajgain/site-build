import { useQuery } from "@tanstack/react-query";
import { getContactInfo } from "@/services/public/contact.api";

export const useGetContactInfo = () => {
  return useQuery({
    queryKey: ["contact-info"],
    queryFn: getContactInfo,
  });
};