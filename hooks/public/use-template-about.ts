"use client";

import { useEffect, useState } from "react";
import { getCurrentOrganizationDomain } from "@/services/auth/current-organization.api";
import { getAboutUs } from "@/services/public/about.api";
import type { AboutUs } from "@/schema/public/about";

export const useTemplateAbout = () => {
  const [aboutUs, setAboutUs] = useState<AboutUs | null>(null);

  useEffect(() => {
    let mounted = true;

    const loadAboutUs = async () => {
      try {
        const domain = await getCurrentOrganizationDomain();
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
