"use client";

import { useEffect, useState } from "react";
import { getAboutUs } from "@/services/public/about.api";
import { getBackendDomain } from "@/services/token-storage";
import type { AboutUs } from "@/schema/public/about";

export const useTemplateAbout = () => {
  const [aboutUs, setAboutUs] = useState<AboutUs | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadAboutUs = async () => {
      try {
        const domain = getBackendDomain();
        const response = await getAboutUs(domain ?? undefined);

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
  }, []);

  return { aboutUs };
};
