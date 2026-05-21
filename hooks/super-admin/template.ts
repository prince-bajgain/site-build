
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTemplate } from "@/services/super-admin/template.api";
import { getTemplates } from "@/services/super-admin/template.api";
import { updateTemplate } from "@/services/super-admin/template.api";
import { deleteTemplate } from "@/services/super-admin/template.api";

//Create Template
export const useCreateTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTemplate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["templates"] });
    },
  });
};

//Get Template
export const useGetTemplates = (
  page: number = 1
) => {
  return useQuery({
    queryKey: ["templates", page],

    queryFn: () =>
      getTemplates({
        page,
      }),

    staleTime: 5 * 60 * 1000, // 5 minutes

    gcTime: 10 * 60 * 1000, // 10 minutes

    placeholderData: (previousData) => previousData,
  });
};

//Update Template
export const useUpdateTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      slug,
      data,
    }: {
      slug: string;
      data: Parameters<typeof updateTemplate>[1];
    }) => updateTemplate(slug, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["templates"] });
    },
  });
};

//Delete Template
export const useDeleteTemplate = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (slug: string) => deleteTemplate(slug),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["templates"] });
    },
  });
};  