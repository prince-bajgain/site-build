import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createStaff, deleteStaff, getStaff } from "@/services/super-admin/staff.api";
import { toast } from "sonner";

export const useCreateStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createStaff,

    onSuccess: (data) => {
      toast.success(data.message || "Staff created successfully");

      
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },

    onError: (error: any) => {
      toast.error(error.message || "Failed to create staff");
    },
  });
};

//Get Staff
export const useGetStaff = () => {
  return useQuery({
    queryKey: ["staff"],
    queryFn: getStaff,
  });
};


//Delete Staff
export const useDeleteStaff = () => {
  return useMutation({
    mutationFn: deleteStaff,
  });
};