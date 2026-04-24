import { useQuery } from "@tanstack/react-query";
import { getGalleries } from "@/services/public/gallery.api";

export const useGalleries = () => {
  return useQuery({
    queryKey: ["galleries"],
    queryFn: getGalleries,
    staleTime: 1000 * 60 * 5,
  });
};