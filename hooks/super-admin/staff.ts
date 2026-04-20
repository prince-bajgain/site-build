import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteStaff, getStaff, inviteStaff, InviteStaffPayload, updateStaff } from "@/services/super-admin/staff.api";
import { toast } from "sonner";


//Invite Staff(Create Staff)
export const useInviteStaff = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: InviteStaffPayload) => inviteStaff(payload),

    onSuccess: (data) => {
      toast.success(data.message || "Staff invited successfully");
      queryClient.invalidateQueries({ queryKey: ["staff"] });
    },

    onError: (error: any) => {
      toast.error(error.message || "Failed to invite staff");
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

//Update Staff
export const useUpdateStaff = () => {
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: InviteStaffPayload }) =>
      updateStaff(id, data),

  });
};

//Delete Staff
export const useDeleteStaff = () => {
  return useMutation({
    mutationFn: deleteStaff,
  });
};