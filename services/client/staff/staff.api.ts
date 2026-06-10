import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { ApiStaff, CreateStaffPayload, StaffListResponse } from "@/types/client/staff/staff.types";

export const getStaffList = async () => {
  const response = await apiClient.get(API_ENDPOINTS.STAFF.STAFF_BASE);
  // The API returns the list directly inside data.data
  return response.data.data.data as ApiStaff[];
};

export const createStaff = async (payload: CreateStaffPayload) => {
  const response = await apiClient.post(API_ENDPOINTS.STAFF.STAFF_BASE, payload);
  return response.data.data as ApiStaff;
};

export const deleteStaff = async (id: number | string) => {
  await apiClient.delete(`${API_ENDPOINTS.STAFF.STAFF_BASE}${id}/`);
};
