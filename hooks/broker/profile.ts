import { useQuery } from "@tanstack/react-query";
import { getBrokerProfile } from "@/services/broker/profile";


export const useBrokerProfile = () => {
    return useQuery({
        queryKey: ["broker-profile"],
        queryFn: getBrokerProfile,
    })
}