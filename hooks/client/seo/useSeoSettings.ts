import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getSeoSettings,
  updateSeoSetings,
  type UpdateSeoSettingsPayload,
} from "@/services/client/seo/seo.api";

export const SEO_QUERY_KEYS = {
  seoSettings: ["seo-settings"] as const,
};

export const useSeoSettings = () => {
  return useQuery({
    queryKey: SEO_QUERY_KEYS.seoSettings,
    queryFn: getSeoSettings,
  });
};

export const useUpdateSeoSettings = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateSeoSettingsPayload) =>
      updateSeoSetings(payload),

    onSuccess: (updatedData) => {
      // Update the cache immediately
      queryClient.setQueryData(
        SEO_QUERY_KEYS.seoSettings,
        updatedData
      );

      // Or alternatively, refetch:
      // queryClient.invalidateQueries({
      //   queryKey: SEO_QUERY_KEYS.seoSettings,
      // });
    },
  });
};