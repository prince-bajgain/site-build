
import {
  MyProfileResponse,
  MyProfileResponseSchema,
} from "@/schema/super-admin/profile/profile.schema";
import apiClient from "@/services/axios-api-client";

export const getBrokerProfile = async (): Promise<MyProfileResponse> => {
  const response = await apiClient.get("/api/v1/user/auth/my-profile/");

  return MyProfileResponseSchema.parse(response.data);
};