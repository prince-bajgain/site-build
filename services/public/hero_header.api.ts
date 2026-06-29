import { HeroHeaderSchema } from "@/schema/public/hero_header";
import apiClient from "../axios-api-client";

export const getHeroHeader = async () => {
    const res = await apiClient.get("/api/v1/public/hero-and-header/get/");

    return HeroHeaderSchema.parse(res.data.data);
}   