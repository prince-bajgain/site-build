
import { useMutation } from "@tanstack/react-query";
import { createBooking } from "../api/client";

export const useCreateBooking = () => {
  return useMutation({
    mutationFn: createBooking,
  });
};