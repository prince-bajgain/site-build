import apiClient from "@/services/axios-api-client"
import { termsSchema } from "@/schema/client/terms-conditions/terms.schema"
import API_ENDPOINTS from "@/services/api.config"

export const getTermsAndConditions = async ()=> {
    const response = await apiClient.get(API_ENDPOINTS.TERMS_CONDITIONS.GET_TERMS_AND_CONDITIONS);
    const parsedData = termsSchema.parse(response.data.data);

    return parsedData;
}