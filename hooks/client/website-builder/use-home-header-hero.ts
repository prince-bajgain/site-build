"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getCurrentOrganizationDomain } from "@/services/auth/current-organization.api";
import {
  getHomeHeaderHero,
  updateHomeHeaderHero,
} from "@/services/client/website-builder/home-header-hero.api";
import type { HeroHeader } from "@/schema/public/hero_header";

export const useHomeHeaderHero = (enabled: boolean) => {
  const [domain, setDomain] = useState<string | undefined>(undefined);
  const [data, setData] = useState<HeroHeader | null>(null);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [backgroundImageFile, setBackgroundImageFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadData = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      const currentDomain = await getCurrentOrganizationDomain();
      setDomain(currentDomain ?? undefined);

      const headerHero = await getHomeHeaderHero(currentDomain ?? undefined);
      setData(headerHero);
      setTitle(headerHero.title ?? "");
      setSubTitle(headerHero.sub_title ?? "");
      setLogoFile(null);
      setBackgroundImageFile(null);
    } catch (error) {
      console.error("Failed to load home header and hero data:", error);
      toast.error("Failed to load header and hero data");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const logoPreviewName = useMemo(() => {
    if (logoFile) return logoFile.name;
    if (!data?.logo) return null;

    const segments = data.logo.split("/");
    return segments[segments.length - 1] || data.logo;
  }, [data?.logo, logoFile]);

  const backgroundPreviewName = useMemo(() => {
    if (backgroundImageFile) return backgroundImageFile.name;
    if (!data?.background_image) return null;

    const segments = data.background_image.split("/");
    return segments[segments.length - 1] || data.background_image;
  }, [backgroundImageFile, data?.background_image]);

  const save = useCallback(async () => {
    if (!enabled) {
      return;
    }

    setIsSaving(true);

    try {
      const updated = await updateHomeHeaderHero(
        {
          title,
          sub_title: subTitle,
          logo: logoFile,
          background_image: backgroundImageFile,
        },
        domain,
      );

      setData(updated);
      setTitle(updated.title ?? "");
      setSubTitle(updated.sub_title ?? "");
      setLogoFile(null);
      setBackgroundImageFile(null);
      toast.success("Header and hero updated successfully");
    } catch (error) {
      console.error("Failed to update home header and hero:", error);
      toast.error("Failed to save header and hero changes");
    } finally {
      setIsSaving(false);
    }
  }, [backgroundImageFile, domain, enabled, logoFile, subTitle, title]);

  return {
    title,
    setTitle,
    subTitle,
    setSubTitle,
    logoFile,
    setLogoFile,
    backgroundImageFile,
    setBackgroundImageFile,
    logoPreviewName,
    backgroundPreviewName,
    isLoading,
    isSaving,
    save,
  };
};
