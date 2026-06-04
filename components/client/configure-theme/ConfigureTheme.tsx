"use client";

import { useState } from "react";
import ThemeHeader from "./Themeheader";
import ThemeCustomizer from "./Themecustomizer";
import ThemeSandbox from "./Themesandbox";

import {
  ApiThemeConfig,
  DEFAULT_THEME,
  ThemeColorKey,
} from "./types";

export default function ConfigureTheme() {
  const [theme, setTheme] =
    useState<Exclude<ApiThemeConfig, null>>(DEFAULT_THEME);

  const [isSaving, setIsSaving] = useState(false);

  const updateColor = (key: ThemeColorKey, value: string) => {
    setTheme((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      await fetch("/api/theme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(theme),
      });
    } catch (error) {
      console.error("Failed to save theme configuration:", error);
    } finally {
      setTimeout(() => setIsSaving(false), 800);
    }
  };

  const resetToDefault = () => setTheme(DEFAULT_THEME);

  return (
    <div className="space-y-8 max-w-6xl mx-auto p-6 text-foreground">
      <ThemeHeader
        isSaving={isSaving}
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