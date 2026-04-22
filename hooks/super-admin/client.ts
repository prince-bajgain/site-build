import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createClient,
  updateClient,
  deleteClient,
} from "@/services/super-admin/client.api";
import { ClientCreatePayload } from "@/schema/super-admin/client.schema";

/* =========================
   CREATE CLIENT
========================= */
export const useCreateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ClientCreatePayload) =>
      createClient(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["client"] });
    },
  });
};

/* =========================
   UPDATE CLIENT
========================= */
export const useUpdateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: Partial<ClientCreatePayload>;
    }) => updateClient(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["client"] });
    },
  });
};

/* =========================
   DELETE CLIENT
========================= */
export const useDeleteClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteClient(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["client"] });
    },
  });
};