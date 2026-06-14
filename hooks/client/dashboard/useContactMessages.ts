import { getContactMessages } from "@/services/client/dashboard/contact-messages.api"
import { useQuery } from "@tanstack/react-query"

export const useContactMessages = () => {
    return useQuery({
        queryKey: ["contact-messages"],
        queryFn: getContactMessages,
    })
}