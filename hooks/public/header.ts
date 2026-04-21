
import { useQuery } from "@tanstack/react-query";
import { getHeader } from "@/services/public/header.api";

export const useHeader = () => {
  return useQuery({
    queryKey: ["header"],
    queryFn: getHeader,
    staleTime: 1000 * 60 * 10, // 10 min cache
  });
};