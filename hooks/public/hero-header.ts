import { useQuery } from "@tanstack/react-query"
import { getHeroHeader } from "@/services/public/hero-header.api"


export const useHeroHeader = () => {
  return useQuery({
    queryKey: ["hero-header"],
    queryFn: getHeroHeader,
  })
}