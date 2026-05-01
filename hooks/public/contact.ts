import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getContactInfo, createContactMessage } from "@/services/public/contact.api";
import { showAppToast } from "@/components/common/toaster";

// Get contact info
export const useGetContactInfo = () => {
  return useQuery({
    queryKey: ["contact-info"],
    queryFn: getContactInfo,
  });
};

// Create contact message
export const useCreateContactMessage = () => {
  return useMutation({
    mutationFn: createContactMessage,

    onSuccess: () => {
      showAppToast({
        title: "Message Sent",
        subtitle: "Your message has been sent successfully",
      });
    },
  });
};