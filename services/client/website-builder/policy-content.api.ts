import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";

export type PolicyPageType = "privacy-policy" | "terms-conditions";

export type PolicyContent = {
  id: number;
  created_at: string;
  updated_at: string;
  content: string;
};

type PolicyContentResponse = {
  status?: string;
  message?: string;
  data?: unknown;
};

const resolvePolicyContent = (raw: unknown): PolicyContent => {
  const payload = raw && typeof raw === "object" ? (raw as PolicyContentResponse) : {};
  const data = payload?.data && typeof payload.data === "object" ? payload.data : payload;

  return data as PolicyContent;
};

const getEndpoints = (pageType: PolicyPageType) => {
  if (pageType === "privacy-policy") {
    return {
      get: API_ENDPOINTS.WEBSITE_BUILDER.GET_PRIVACY_POLICY,
      update: API_ENDPOINTS.WEBSITE_BUILDER.UPDATE_PRIVACY_POLICY,
    };
  }

  return {
    get: API_ENDPOINTS.WEBSITE_BUILDER.GET_TERMS_CONDITIONS,
    update: API_ENDPOINTS.WEBSITE_BUILDER.UPDATE_TERMS_CONDITIONS,
  };
};

export const getPolicyContent = async (pageType: PolicyPageType): Promise<PolicyContent> => {
  const endpoints = getEndpoints(pageType);
  const response = await apiClient.get(endpoints.get);
  return resolvePolicyContent(response.data);
};

export const updatePolicyContent = async (
  pageType: PolicyPageType,
  content: string,
): Promise<PolicyContent> => {
  const endpoints = getEndpoints(pageType);
  const formData = new FormData();
  formData.append("content", content);

  const response = await apiClient.patch(endpoints.update, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return resolvePolicyContent(response.data);
};