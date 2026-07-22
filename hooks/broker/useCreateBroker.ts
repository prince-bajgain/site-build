import { useMutation, useQueryClient } from "@tanstack/react-query";
import { type CreateBrokerPayload } from "@/schema/broker/broker.schema";
import { createBroker } from "@/services/broker/broker.api";

export const BROKER_QUERY_KEYS = {
  all: ["brokers"] as const,
};

export const useCreateBroker = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateBrokerPayload) =>
      createBroker(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: BROKER_QUERY_KEYS.all,
      });
    },
  });
};