import { privacyPolicySchema } from "@/schema/client/privacy-policy/privacyPolicy.schema";
import API_ENDPOINTS from "@/services/api.config";
import apiClient from "@/services/axios-api-client";

export const getPrivacyPolicy = async () => {
    const res = await apiClient.get(API_ENDPOINTS.TERMS_CONDITIONS.GET_PRIVACY_POLICY);
    const parsedData = privacyPolicySchema.parse(res.data.data);

    return parsedData;
}