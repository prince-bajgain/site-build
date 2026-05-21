import { useQuery } from "@tanstack/react-query";
import { getMyProfile } from "@/services/super-admin/profile/profile";


export const useMyProfile = () => {
    return useQuery({
        queryKey: ["my-profile"],
        queryFn: getMyProfile,
    })
}
