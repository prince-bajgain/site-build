"use client";

import { useEffect, useState } from "react";
import ThemeHeader from "./Themeheader";
import ThemeCustomizer from "./Themecustomizer";
import ThemeSandbox from "./Themesandbox";

import {
  ApiThemeConfig,
  DEFAULT_THEME,
  ThemeColorKey,
} from "./types";

import { useThemeSettings } from "@/hooks/client/configure-theme/useTheme";
import { showAppToast } from "@/components/common/toaster";

export default function ConfigureTheme() {
  const {
    data: themeSettings,
    isLoading,
    updateThemeSettings,
    isUpdating,
  } = useThemeSettings();

  const [theme, setTheme] =
    useState<Exclude<ApiThemeConfig, null>>(DEFAULT_THEME);

  useEffect(() => {
    if (themeSettings) {
      setTheme(themeSettings);
    }
  }, [themeSettings]);

  const updateColor = (
    key: ThemeColorKey,
    value: string
  ) => {
    setTheme((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const getLuminance = (hex: string) => {
    const color = hex.replace("#", "");

    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);

    return 0.299 * r + 0.587 * g + 0.114 * b;
  };

  const isDark = (hex: string) =>
    getLuminance(hex) < 100;

  const isLight = (hex: string) =>
    getLuminance(hex) > 180;

  const isMedium = (hex: string) => {
    const lum = getLuminance(hex);
    return lum >= 80 && lum <= 180;
  };

  const validateTheme = () => {
    if (!isDark(theme.foreground_color)) {
      showAppToast({
        title: "Invalid Theme",
        subtitle:
          "Foreground color must be dark for proper readability.",
        type: "error"
      });
      return false;
    }

    if (!isLight(theme.background_color)) {
      showAppToast({
        title: "Invalid Theme",
        subtitle:
          "Background color must be light for proper contrast.",
        type: "error"
      });
      return false;
    }

    if (!isMedium(theme.primary_color)) {
      showAppToast({
        title: "Invalid Theme",
        subtitle:
          "Primary color should be medium intensity (not too dark and not too bright).",
        type: "error"
      });
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateTheme()) return;

    try {
      await updateThemeSettings(theme);
    } catch (error) {
      console.error(
        "Failed to save theme configuration:",
        error
      );
    }
  };

  const resetToDefault = () => {
    setTheme(DEFAULT_THEME);
  };

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        Loading theme settings...
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto p-6 text-foreground">
      <ThemeHeader
        isSaving={isUpdating}
        onSave={handleSave}
        onReset={resetToDefault}
      />

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-6">
          <ThemeCustomizer
            theme={theme}
            onColorChange={updateColor}
          />
        </div>

        <div className="lg:col-span-7">
          <ThemeSandbox theme={theme} />
        </div>
      </div>
    </div>
  );
}