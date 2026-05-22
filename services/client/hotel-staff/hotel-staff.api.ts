import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { StaffResponseSchema } from "@/schema/super-admin/staff.schema";
import type { Staff } from "@/schema/super-admin/staff.schema";


export const createStaff = async (payload: {
  full_name: string;
  email: string;
  role: string;
  password: string;
}) => {
  const res = await apiClient.post(API_ENDPOINTS.STAFF.STAFF_BASE, payload);

  return StaffResponseSchema.parse(res.data);
};


export const getStaff = async (): Promise<Staff[]> => {
  const res = await apiClient.get(API_ENDPOINTS.STAFF.STAFF_BASE);
  const rawData = res.data?.data;

  if (Array.isArray(rawData)) {
    return rawData;
  }

  if (Array.isArray(rawData?.data)) {
    return rawData.data;
  }

  return [];
};


export const deleteStaff = async (id: number) => {
  const res = await apiClient.delete(`${API_ENDPOINTS.STAFF.STAFF_BASE}${id}/`);

  return res.data;
};