import { getBrokerDashboard } from "@/services/broker/dashboard.api";
import { useQuery } from "@tanstack/react-query";

export const BROKER_QUERY_KEYS = {
  dashboard: ["broker-dashboard"] as const,
};

export const useBrokerDashboard = () => {
  return useQuery({
    queryKey: BROKER_QUERY_KEYS.dashboard,
    queryFn: getBrokerDashboard,
  });
};