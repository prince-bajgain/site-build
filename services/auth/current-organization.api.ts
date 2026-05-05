import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { normalizeCurrentOrganizationResponse } from "@/services/auth/current-organization-normalizer";

export const getCurrentOrganizationTenant = async () => {
  const response = await apiClient.get(API_ENDPOINTS.AUTH.CURRENT_ORGANIZATION);
  return normalizeCurrentOrganizationResponse(response.data);
};

export const getCurrentOrganizationDomain = async () => {
  const organization = await getCurrentOrganizationTenant();
  return organization.domain;
};
