import type { AboutUs } from "@/schema/public/about";
import { getAboutUs } from "@/services/public/about.api";

export const getTemplateAboutUs = async (domain?: string): Promise<AboutUs> => {
  return getAboutUs(domain);
};