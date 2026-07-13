import { setDefaultTheme } from "@/services/client/configure-theme/theme.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDefaultThemeSettings = () => {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: setDefaultTheme,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["themeSettings"],
      });
    },
  });

  return {
    setDefaultThemeSettings: mutation.mutateAsync,
    isUpdating: mutation.isPending,
  };
};