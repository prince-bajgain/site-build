import apiClient from "@/services/axios-api-client";
import { StaffResponseSchema } from "@/schema/super-admin/staff.schema";

//Invite Staff
export const createStaff = async (payload: {
  full_name: string;
  email: string;
  role: string;
}) => {
  const res = await apiClient.post("/api/v1/staff/staff/", payload);

  return StaffResponseSchema.parse(res.data);
};

//Get Staff
export const getStaff = async () => {
  const res = await apiClient.get("/api/v1/staff/staff/");

  return res.data;
};

// //Update Staff
// export const updateStaff = async (id: number, payload: InviteStaffPayload) => {
//   const res = await apiClient.patch(`/api/v1/staff/staff/${id}/`, payload);

//   return res.data;
// };

//Delete Staff
export const deleteStaff = async (id: number) => {
  const res = await apiClient.delete(`/api/v1/staff/staff/${id}/`);

  return res.data;
};