"use client";

import { useEffect, useState } from "react";
import { getTemplateAboutUs } from "@/services/public/template-about.api";
import type { AboutUs } from "@/schema/public/about";

export const useTemplateAbout = (domain?: string) => {
  const [aboutUs, setAboutUs] = useState<AboutUs | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadAboutUs = async () => {
      try {
        const response = await getTemplateAboutUs(domain);

        if (mounted) {
          setAboutUs(response);
        }
      } catch (error) {
        console.error("Failed to load template about data:", error);
      }
    };

    loadAboutUs();

    return () => {
      mounted = false;
    };
  }, [domain]);

  return { aboutUs };
};
