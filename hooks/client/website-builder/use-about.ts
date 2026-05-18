"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { IMAGE_BASE_URL } from "@/services/api.endpoint";
import { getBackendDomain } from "@/services/token-storage";
import { getAboutUs, updateAboutUs } from "@/services/client/website-builder/about-us.api";
import type { AboutUs } from "@/schema/public/about";

let cachedAboutSection: AboutUs | null = null;
let cachedAboutSectionPromise: Promise<AboutUs> | null = null;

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

const toInputValue = (value?: number | null) => (value ?? 0).toString();

const toNumberValue = (value: string) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
};

export const useAboutSection = (enabled: boolean) => {
  const [data, setData] = useState<AboutUs | null>(null);
  const [title1, setTitle1] = useState("");
  const [sectionImageFile, setSectionImageFile] = useState<File | null>(null);
  const [sectionImagePreviewUrl, setSectionImagePreviewUrl] = useState<string | null>(null);
  const [teamMemberCounts, setTeamMemberCounts] = useState("0");
  const [yearOfEstablishment, setYearOfEstablishment] = useState("0");
  const [happyGuestsCount, setHappyGuestsCount] = useState("0");
  const [awardsCount, setAwardsCount] = useState("0");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadData = useCallback(async () => {
    if (!enabled) {
      setIsLoading(false);
      return;
    }

    if (cachedAboutSection) {
      setData(cachedAboutSection);
      setTitle1(cachedAboutSection.title1 ?? "");
      setTeamMemberCounts(toInputValue(cachedAboutSection.team_member_counts));
      setYearOfEstablishment(toInputValue(cachedAboutSection.year_of_establishment));
      setHappyGuestsCount(toInputValue(cachedAboutSection.happy_guests_count));
      setAwardsCount(toInputValue(cachedAboutSection.awards_count));
      setSectionImageFile(null);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      const aboutUs = cachedAboutSectionPromise
        ? await cachedAboutSectionPromise
        : await (cachedAboutSectionPromise = getAboutUs());

      cachedAboutSection = aboutUs;
      cachedAboutSectionPromise = null;
      setData(aboutUs);
      setTitle1(aboutUs.title1 ?? "");
      setTeamMemberCounts(toInputValue(aboutUs.team_member_counts));
      setYearOfEstablishment(toInputValue(aboutUs.year_of_establishment));
      setHappyGuestsCount(toInputValue(aboutUs.happy_guests_count));
      setAwardsCount(toInputValue(aboutUs.awards_count));
      setSectionImageFile(null);
    } catch (error) {
      cachedAboutSectionPromise = null;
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
      sectionImageFile !== null ||
      teamMemberCounts !== toInputValue(data?.team_member_counts) ||
      yearOfEstablishment !== toInputValue(data?.year_of_establishment) ||
      happyGuestsCount !== toInputValue(data?.happy_guests_count) ||
      awardsCount !== toInputValue(data?.awards_count)
    );
  }, [
    awardsCount,
    data?.awards_count,
    data?.happy_guests_count,
    data?.team_member_counts,
    data?.title1,
    happyGuestsCount,
    sectionImageFile,
    teamMemberCounts,
    title1,
    yearOfEstablishment,
  ]);

  const save = useCallback(async () => {
    if (!enabled) {
      return;
    }

    setIsSaving(true);

    try {
      const updated = await updateAboutUs({
        title1,
        section_img: sectionImageFile,
        team_member_counts: toNumberValue(teamMemberCounts),
        year_of_establishment: toNumberValue(yearOfEstablishment),
        happy_guests_count: toNumberValue(happyGuestsCount),
        awards_count: toNumberValue(awardsCount),
      });

      cachedAboutSection = updated;
      cachedAboutSectionPromise = null;
      setData(updated);
      setTitle1(updated.title1 ?? "");
      setTeamMemberCounts(toInputValue(updated.team_member_counts));
      setYearOfEstablishment(toInputValue(updated.year_of_establishment));
      setHappyGuestsCount(toInputValue(updated.happy_guests_count));
      setAwardsCount(toInputValue(updated.awards_count));
      setSectionImageFile(null);
      toast.success("About section updated successfully");
    } catch (error) {
      console.error("Failed to update about us:", error);
      toast.error("Failed to save the changes");
    } finally {
      setIsSaving(false);
    }
  }, [
    awardsCount,
    enabled,
    happyGuestsCount,
    sectionImageFile,
    teamMemberCounts,
    title1,
    yearOfEstablishment,
  ]);

  return {
    title1,
    setTitle1,
    sectionImageFile,
    setSectionImageFile,
    sectionImagePreviewName,
    sectionImagePreviewUrl,
    teamMemberCounts,
    setTeamMemberCounts,
    yearOfEstablishment,
    setYearOfEstablishment,
    happyGuestsCount,
    setHappyGuestsCount,
    awardsCount,
    setAwardsCount,
    isLoading,
    isSaving,
    isDirty,
    save,
  };
};
