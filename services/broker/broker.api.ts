import apiClient from "../axios-api-client";
import {
  CreateBrokerPayloadSchema,
  CreateBrokerResponseSchema,
  BrokerListResponseSchema,
  type CreateBrokerPayload,
} from "@/schema/broker/broker.schema";

export const createBroker = async (
  payload: CreateBrokerPayload
) => {
  const validatedPayload =
    CreateBrokerPayloadSchema.parse(payload);

  const res = await apiClient.post(
    "/api/v1/user/user/create-broker/",
    validatedPayload
  );

  return CreateBrokerResponseSchema.parse(res.data).data;
};

export const getBrokers = async () => {
  const res = await apiClient.get(
    "/api/v1/user/user/get-all-broker"
  );

  const parsed = BrokerListResponseSchema.parse(res.data);

  // Returns:
  // {
  //   count,
  //   total_pages,
  //   current_page,
  //   next_page,
  //   previous_page,
  //   data: Broker[]
  // }
  return parsed.data;
};