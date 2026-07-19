import { sendResetPasswordLink } from "@/services/broker/password"
import { useMutation } from "@tanstack/react-query"

export const useResetPasswordLink = () => {
  return useMutation({
    mutationFn: sendResetPasswordLink,
  })
}