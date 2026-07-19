import { useQuery } from "@tanstack/react-query";
import {
  getBrokers,
  type GetBrokersParams,
} from "@/services/broker/broker.api";

export const BROKER_QUERY_KEYS = {
  all: ["brokers"] as const,
};

export const useBrokers = (
  params?: GetBrokersParams
) => {
  return useQuery({
    queryKey: [...BROKER_QUERY_KEYS.all, params],
    queryFn: () => getBrokers(params),
  });
};