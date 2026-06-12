import { getTermsAndConditions } from "@/services/client/terms-conditions/terms-conditions.api"
import { useQuery } from "@tanstack/react-query"

export const useTerms = ()=> {
    return useQuery({
        queryKey: ["terms"],
        queryFn: getTermsAndConditions,
    })
}