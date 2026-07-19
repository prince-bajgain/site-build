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

export interface GetBrokersParams {
  page?: number;
  search?: string;
  is_active?: boolean;
}

export const getBrokers = async (
  params?: GetBrokersParams
) => {
  const searchParams = new URLSearchParams();

  if (params?.page) {
    searchParams.set("page", params.page.toString());
  }

  if (params?.search) {
    searchParams.set("search", params.search);
  }

  if (params?.is_active !== undefined) {
    searchParams.set(
      "is_active",
      String(params.is_active)
    );
  }

  const query = searchParams.toString();

  const res = await apiClient.get(
    `/api/v1/user/user/get-all-broker${
      query ? `?${query}` : ""
    }`
  );

  return BrokerListResponseSchema.parse(res.data).data;
};