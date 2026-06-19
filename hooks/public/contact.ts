import { useQuery, useMutation } from "@tanstack/react-query";
import {
  getContactInfo,
  createContactMessage,
} from "@/services/public/contact.api";
import { toast } from "sonner";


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
      toast.success("Message sent successfully");
    },
    onError: () => {
      toast.error("Failed to send message");
    },
  });
};
