// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { createBooking } from "@/services/public/booking.api";

// //create booking
// export const useCreateBooking = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: createBooking,

//     onSuccess: () => {
//       console.log("Booking created successfully");

//       queryClient.invalidateQueries({
//         queryKey: ["bookings"],
//       });
//     },

//     onError: (error) => {
//       console.error("Error creating booking", error);
//     },
//   });
// };

import { useMutation } from "@tanstack/react-query";
import { createBooking } from "@/services/public/booking.api";

export const useCreateBooking = () => {
  return useMutation({
    mutationFn: createBooking,
  });
};
