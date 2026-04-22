import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createStaff,
  deleteStaff,
  getStaff,
} from "@/services/super-admin/staff.api";
import { toast } from "sonner";

// CREATE
export const useCreateStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createStaff,

    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },

    onError: (error: any) => {
      toast.error(error?.message || "Failed to create staff");
    },
  });
};

// GET
export const useGetStaff = () => {
  return useQuery({
    queryKey: ["staff"],
    queryFn: getStaff,
  });
};

// DELETE
export const useDeleteStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteStaff,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },

    onError: () => {
      toast.error("Failed to delete staff");
    },
  });
};