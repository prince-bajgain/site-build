"use client";

import React from "react";
import { ApiThemeConfig } from "./configure-theme/types";

type ThemeWrapperProps = {
  theme?: ApiThemeConfig;
  children: React.ReactNode;
};

export default function ThemeWrapper({ theme, children }: ThemeWrapperProps) {
  console.log("Theme:",theme);
  
  return (
    <div
      style={
        {
          "--primary": theme?.primary_color,
          "--secondary": theme?.secondary_color,
          "--accent": theme?.accent_color,
          "--background": theme?.background_color,
          "--foreground": theme?.foreground_color,
          "--muted": theme?.accent_color,
        } as React.CSSProperties
      }
      className="theme-root min-h-screen"
    >
      {children}
    </div>
  );
}
