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

  const updateColor = (key: ThemeColorKey, value: string) => {
    setTheme((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = async () => {
    try {
      await updateThemeSettings(theme);
    } catch (error) {
      console.error("Failed to save theme configuration:", error);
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