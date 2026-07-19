import { z } from "zod";

export const BrokerDashboardDataSchema = z.object({
  total_clients: z.number(),
  active_clients: z.number(),
  expired_clients: z.number(),
  total_revenue: z.number(),
});

export type BrokerDashboardData = z.infer<typeof BrokerDashboardDataSchema>;
