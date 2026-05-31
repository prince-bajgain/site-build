import { useQuery } from "@tanstack/react-query";
import { getHomePageData } from "@/services/public/home";

export const useHomePageData = () => {
  return useQuery({
    queryKey: ["home-page-data"],
    queryFn: getHomePageData,
  });
};