import { getThemeSettings, updateThemeSettings } from "@/services/client/configure-theme/theme.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useThemeSettings = () => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["themeSettings"],
    queryFn: getThemeSettings,
    refetchOnWindowFocus: false,
  });

  const mutation = useMutation({
    mutationFn: updateThemeSettings,
    onSuccess: (updatedSettings) => {
      queryClient.setQueryData(
        ["themeSettings"],
        updatedSettings
      );
    },
  });

  return {
    ...query,
    updateThemeSettings: mutation.mutateAsync,
    isUpdating: mutation.isPending,
  };
};