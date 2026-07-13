import {
  createHomeFacility,
  deleteHomeFacility,
  getHomeFacilities,
  updateHomeFacility,
} from "@/services/client/website-builder/home-facilities.api";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const HOME_FACILITIES_QUERY_KEY = ["homeFacilities"];

export const useGetHomeFacilities = () => {
  return useQuery({
    queryKey: HOME_FACILITIES_QUERY_KEY,
    queryFn: getHomeFacilities,
  });
};

export const useCreateHomeFacility = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createHomeFacility,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: HOME_FACILITIES_QUERY_KEY,
      });
    },
  });
};

export const useUpdateHomeFacility = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number | string;
      payload: {
        name: string;
        is_visible: boolean,
        image?: File | undefined,
      };
    }) => updateHomeFacility(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: HOME_FACILITIES_QUERY_KEY,
      });
    },
  });
};

export const useDeleteHomeFacility = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteHomeFacility,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: HOME_FACILITIES_QUERY_KEY,
      });
    },
  });
};