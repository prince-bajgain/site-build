import { ResetPasswordLinkResponse } from "@/schema/super-admin/profile/password.schema"
import apiClient from "@/services/axios-api-client"

export const sendResetPasswordLink = async (email: string) => {
  const res = await apiClient.post<ResetPasswordLinkResponse>(
    "/api/v1/user/auth/reset-password-link/",
    { email }
  )

  return res.data
}