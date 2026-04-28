import { useQuery } from "@tanstack/react-query";
import { getClientGraph } from "@/services/super-admin/dashboard/client_graph.api";

export const useClientGraph = (type: "week" | "month" | "year") => {
  return useQuery({
    queryKey: ["client-graph", type],
    queryFn: () => getClientGraph(type),
    select: (res) => res.data,
  });
};