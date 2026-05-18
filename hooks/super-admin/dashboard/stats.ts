import { useQuery } from "@tanstack/react-query";
import { getDashboardStats } from "@/services/super-admin/dashboard/stats.api";

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: getDashboardStats,
  });
};
