
import { GetHeroHeaderResponse } from "@/schema/public/hero-header"
import apiClient from "../axios-api-client"

export const getHeroHeader =
  async (): Promise<GetHeroHeaderResponse> => {
    const response = await apiClient.get(
      "/api/v1/public/hero-and-header/get/"
    )

    return response.data
  }