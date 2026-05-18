import { useMutation } from "@tanstack/react-query"
import { sendResetPasswordLink } from "@/services/super-admin/profile/password"

export const useResetPasswordLink = () => {
  return useMutation({
    mutationFn: sendResetPasswordLink,
  })
}