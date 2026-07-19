import { BrokerDashboardDataSchema } from "@/schema/broker/dashboard.schema";
import apiClient from "../axios-api-client";

export const getBrokerDashboard = async () => {
  const res = await apiClient.get(`/api/v1/customer/dashboard/dashboard-data-for-broker/`)
  return BrokerDashboardDataSchema.parse(res.data.data);
};
