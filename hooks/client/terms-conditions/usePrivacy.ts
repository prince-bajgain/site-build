import { getPrivacyPolicy } from "@/services/client/privacy-policy/privacy-policy.api"
import { useQuery } from "@tanstack/react-query"

export const usePrivacy = ()=> {
    return useQuery({
        queryKey: ["policy"],
        queryFn: getPrivacyPolicy,
    })
}