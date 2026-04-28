import { getRevenueGraph } from "@/services/super-admin/dashboard/reveune_graph.api";
import { useQuery } from "@tanstack/react-query";

export const useRevenueGraph = (type: "week" | "month" | "year") => {
  return useQuery({
    queryKey: ["revenue-graph", type],
    queryFn: () => getRevenueGraph(type),
    select: (res) => res.data,
  });
};