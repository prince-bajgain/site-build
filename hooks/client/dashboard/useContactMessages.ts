import { getContactMessages } from "@/services/client/dashboard/contact-messages.api"
import { useQuery } from "@tanstack/react-query"

type UseContactMessagesParams = {
  page_size: number,
  search: string,
};

export const useContactMessages = (params?: UseContactMessagesParams) => {
    return useQuery({
        queryKey: ["contact-messages",params],
        queryFn: ()=> getContactMessages(params),
    })
}