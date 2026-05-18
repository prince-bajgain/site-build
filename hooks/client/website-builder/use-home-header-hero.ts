"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { IMAGE_BASE_URL } from "@/services/api.endpoint";
import { getBackendDomain } from "@/services/token-storage";
import {
  getHomeHeaderHero,
  updateHomeHeaderHero,
} from "@/services/client/website-builder/home-header-hero.api";
import type { HeroHeader } from "@/schema/public/hero_header";

let cachedHomeHeaderHero: HeroHeader | null = null;
let cachedHomeHeaderHeroPromise: Promise<HeroHeader> | null = null;

const normalizeOrigin = (value: string) => {
  const cleanedValue = value.trim().replace(/^\/+|\/+$/g, "");

  if (cleanedValue.startsWith("http://") || cleanedValue.startsWith("https://")) {
    return cleanedValue;
  }

  return `https://${cleanedValue}`;
};

const resolveImageUrl = (value: string | null, fallback?: string | null) => {
  if (!value) return null;

  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }

  const imageBaseUrl = IMAGE_BASE_URL || fallback || getBackendDomain();
  if (!imageBaseUrl) return value;

  const origin = normalizeOrigin(imageBaseUrl);
  const path = value.startsWith("/") ? value : `/${value}`;
  return new URL(path, `${origin}/`).toString();
};

export const useHomeHeaderHero = (enabled: boolean) => {
  const [data, setData] = useState<HeroHeader | null>(null);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [backgroundImageFile, setBackgroundImageFile] = useState<File | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [backgroundPreviewUrl, setBackgroundPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadData = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    if (cachedHomeHeaderHero) {
      setData(cachedHomeHeaderHero);
      setTitle(cachedHomeHeaderHero.title ?? "");
      setSubTitle(cachedHomeHeaderHero.sub_title ?? "");
      setLogoFile(null);
      setBackgroundImageFile(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      const headerHero = cachedHomeHeaderHeroPromise
        ? await cachedHomeHeaderHeroPromise
        : await (cachedHomeHeaderHeroPromise = getHomeHeaderHero());

      cachedHomeHeaderHero = headerHero;
      cachedHomeHeaderHeroPromise = null;
      setData(headerHero);
      setTitle(headerHero.title ?? "");
      setSubTitle(headerHero.sub_title ?? "");
      setLogoFile(null);
      setBackgroundImageFile(null);
    } catch (error) {
      cachedHomeHeaderHeroPromise = null;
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

  useEffect(() => {
    if (!logoFile) {
      setLogoPreviewUrl(resolveImageUrl(data?.logo ?? null, getBackendDomain()));
      return;
    }

    const objectUrl = URL.createObjectURL(logoFile);
    setLogoPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [data?.logo, logoFile]);

  useEffect(() => {
    if (!backgroundImageFile) {
      setBackgroundPreviewUrl(resolveImageUrl(data?.background_image ?? null, getBackendDomain()));
      return;
    }

    const objectUrl = URL.createObjectURL(backgroundImageFile);
    setBackgroundPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [backgroundImageFile, data?.background_image]);

  const isDirty = useMemo(() => {
    const initialTitle = data?.title ?? "";
    const initialSubTitle = data?.sub_title ?? "";

    return (
      title !== initialTitle ||
      subTitle !== initialSubTitle ||
      logoFile !== null ||
      backgroundImageFile !== null
    );
  }, [backgroundImageFile, data?.sub_title, data?.title, logoFile, subTitle, title]);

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
      );

      cachedHomeHeaderHero = updated;
      cachedHomeHeaderHeroPromise = null;
      setData(updated);
      setTitle(updated.title ?? "");
      setSubTitle(updated.sub_title ?? "");
      setLogoFile(null);
      setBackgroundImageFile(null);
      const updateMessages: string[] = [];
      
      if (logoFile) {
        updateMessages.push("Header logo updated successfully");
      }
      
      if (backgroundImageFile) {
        updateMessages.push("Hero background updated successfully");
      }
      
      if (title !== (data?.title ?? "") || subTitle !== (data?.sub_title ?? "")) {
        if (!logoFile && !backgroundImageFile) {
          updateMessages.push("Hero content updated successfully");
        }
      }
      updateMessages.forEach((message) => {
        toast.success(message);
      });
    } catch (error) {
      console.error("Failed to update:", error);
      toast.error("Failed to save the changes");
    } finally {
      setIsSaving(false);
    }
  }, [backgroundImageFile, data?.sub_title, data?.title, enabled, logoFile, subTitle, title]);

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
    logoPreviewUrl,
    backgroundPreviewName,
    backgroundPreviewUrl,
    isLoading,
    isSaving,
    isDirty,
    save,
  };
};
