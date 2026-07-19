import { useQuery } from "@tanstack/react-query";
import { getBrokers } from "@/services/broker/broker.api";

export const BROKER_QUERY_KEYS = {
  all: ["brokers"] as const,
};

export const useBrokers = () => {
  return useQuery({
    queryKey: BROKER_QUERY_KEYS.all,
    queryFn: getBrokers,
  });
};