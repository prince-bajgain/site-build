"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { IMAGE_BASE_URL } from "@/services/api.endpoint";
import { getBackendDomain } from "@/services/token-storage";
import { getAboutUs, updateAboutUs } from "@/services/client/website-builder/about-us.api";
import type { AboutUs } from "@/schema/public/about";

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

export const useAboutSection = (enabled: boolean) => {
  const [data, setData] = useState<AboutUs | null>(null);
  const [title1, setTitle1] = useState("");
  const [sectionImageFile, setSectionImageFile] = useState<File | null>(null);
  const [sectionImagePreviewUrl, setSectionImagePreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadData = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      const aboutUs = await getAboutUs();
      setData(aboutUs);
      setTitle1(aboutUs.title1 ?? "");
      setSectionImageFile(null);
    } catch (error) {
      console.error("Failed to load about us data:", error);
      toast.error("Failed to load about us data");
    } finally {
      setIsLoading(false);
    }
  }, [enabled]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const sectionImagePreviewName = useMemo(() => {
    if (sectionImageFile) return sectionImageFile.name;
    if (!data?.section_img) return null;

    const segments = data.section_img.split("/");
    return segments[segments.length - 1] || data.section_img;
  }, [data?.section_img, sectionImageFile]);

  useEffect(() => {
    if (!sectionImageFile) {
      setSectionImagePreviewUrl(resolveImageUrl(data?.section_img ?? null, getBackendDomain()));
      return;
    }

    const objectUrl = URL.createObjectURL(sectionImageFile);
    setSectionImagePreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [data?.section_img, sectionImageFile]);

  const isDirty = useMemo(() => {
    const initialTitle1 = data?.title1 ?? "";

    return (
      title1 !== initialTitle1 ||
      sectionImageFile !== null
    );
  }, [data?.title1, sectionImageFile, title1]);

  const save = useCallback(async () => {
    if (!enabled) {
      return;
    }

    setIsSaving(true);

    try {
      const updated = await updateAboutUs({
        title1,
        section_img: sectionImageFile,
      });

      setData(updated);
      setTitle1(updated.title1 ?? "");
      setSectionImageFile(null);
      toast.success("About section updated successfully");
    } catch (error) {
      console.error("Failed to update about us:", error);
      toast.error("Failed to save the changes");
    } finally {
      setIsSaving(false);
    }
  }, [enabled, sectionImageFile, title1]);

  return {
    title1,
    setTitle1,
    sectionImageFile,
    setSectionImageFile,
    sectionImagePreviewName,
    sectionImagePreviewUrl,
    isLoading,
    isSaving,
    isDirty,
    save,
  };
};
