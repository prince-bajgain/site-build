
import { useMutation } from "@tanstack/react-query";
import { createTemplate } from "@/services/super-admin/template.api";
import { useQuery } from "@tanstack/react-query";
import { getTemplates } from "@/services/super-admin/template.api";
import { updateTemplate } from "@/services/super-admin/template.api";
import { deleteTemplate } from "@/services/super-admin/template.api";

//Create Template
export const useCreateTemplate = () => {
  return useMutation({
    mutationFn: createTemplate,
  });
};

//Get Template
export const useGetTemplates = () => {
  return useQuery({
    queryKey: ["templates"],
    queryFn: getTemplates,
  });
};

//Update Template
export const useUpdateTemplate = () => {
  return useMutation({
    mutationFn: ({
      slug,
      data,
    }: {
      slug: string;
      data: Parameters<typeof updateTemplate>[1];
    }) => updateTemplate(slug, data),
  });
};

//Delete Template
export const useDeleteTemplate = () => {
  return useMutation({
    mutationFn: deleteTemplate,
  });
};  