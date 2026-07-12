"use client";

import { Button } from "@/components/ui/button";
import { Eye, Monitor } from "lucide-react";
import { ApiThemeConfig } from "./types";

interface ThemeSandboxProps {
  theme: Exclude<ApiThemeConfig, null>;
}

export default function ThemeSandbox({ theme }: ThemeSandboxProps) {
  return (
    <div className="space-y-3">
      {/* Scope Header */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground px-1">
        <Eye className="w-4 h-4" />
        <span className="font-medium">
          Sandbox Scope (Semantic Execution Sandbox)
        </span>
      </div>

      {/* Main Sandbox Window */}
      <div
        className="rounded-xl border border-border shadow-xl overflow-hidden min-h-115 transition-all duration-300"
        style={{
          backgroundColor: theme.background_color,
          color: theme.foreground_color,
        }}
      >
        {/* Window Titlebar */}
        <div className="flex items-center justify-between border-b px-6 py-3 bg-black/5 dark:bg-white/5 backdrop-blur border-current opacity-80">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />

            <span className="text-xs font-mono tracking-tight opacity-50 ml-4">
              https://yourplatform.dev/preview
            </span>
          </div>

          <Monitor className="w-4 h-4 opacity-40" />
        </div>

        {/* Viewport Content mirroring Awards Layout */}
        <div className="p-8 space-y-8">
          
          {/* Header Block matching Template Layout */}
          <div className="flex flex-col items-center text-center space-y-2">
            {/* Eyebrow Style (text-secondary + uppercase styling) */}
            <p 
              className="text-xs font-bold tracking-[0.22em] uppercase"
              style={{ color: theme.secondary_color }}
            >
              Awards & Recognition Eyebrow
            </p>

            {/* Main Header Style (text-accent + Cormorant Font Look) */}
            <h2
              className="text-3xl font-light tracking-wide"
              style={{ 
                fontFamily: "'Cormorant Garamond', serif",
                color: theme.accent_color 
              }}
            >
              System Performance Title
            </h2>

            {/* Injected Divider Line (bg-secondary) */}
            <span 
              className="w-12 h-0.5" 
              style={{ backgroundColor: theme.secondary_color }}
            />
          </div>

          {/* Cards Area */}
          <div className="grid sm:grid-cols-2 gap-4">
            
            {/* Card Object */}
            <div
              className="p-5 rounded-md border flex flex-col h-full bg-transparent transition-all duration-300 hover:-translate-y-1"
              style={{ borderColor: 'rgba(156, 163, 175, 0.3)' }} // Simulating the light border-gray-200
            >
              {/* Dummy Image Placeholder Box */}
              <div className="flex items-center justify-center w-full h-24 rounded bg-black/5 dark:bg-white/5 text-xs opacity-40 mb-4">
                [ Dynamic Image Node Preview ]
              </div>

              {/* Card Title (text-secondary + Cormorant) */}
              <h3 
                className="text-xl font-semibold mb-2 text-center"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  color: theme.secondary_color 
                }}
              >
                Award Category Title
              </h3>

              {/* Card Description (text-secondary + body font) */}
              <p 
                className="text-sm leading-6 text-center opacity-90"
                style={{ color: theme.secondary_color }}
              >
                This viewport evaluates how custom parameters look on your production layouts.
              </p>
            </div>

            {/* Card Object 2 */}
            <div
              className="p-5 rounded-md border flex flex-col h-full bg-transparent transition-all duration-300 hover:-translate-y-1"
              style={{ borderColor: 'rgba(156, 163, 175, 0.3)' }}
            >
              <div className="flex items-center justify-center w-full h-24 rounded bg-black/5 dark:bg-white/5 text-xs opacity-40 mb-4">
                [ Dynamic Image Node Preview ]
              </div>

              <h3 
                className="text-xl font-semibold mb-2 text-center"
                style={{ 
                  fontFamily: "'Cormorant Garamond', serif",
                  color: theme.secondary_color 
                }}
              >
                Distinguished Milestone
              </h3>

              <p 
                className="text-sm leading-6 text-center opacity-90"
                style={{ color: theme.secondary_color }}
              >
                Cards leverage structural system shifts based on fallback hierarchies gracefully.
              </p>
            </div>

          </div>

          {/* Controls & CTAs Row */}
          <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-current/10 border-dashed">
            <Button
              size="sm"
              className="shadow-sm font-semibold transition-transform active:scale-95"
              style={{ 
                backgroundColor: theme.primary_color,
                color: theme.background_color
              }}
            >
              Primary Action
            </Button>

            <Button
              size="sm"
              variant="outline"
              className="bg-transparent font-semibold border-current hover:bg-current/5"
              style={{ color: theme.primary_color }}
            >
              Secondary Link
            </Button>

            <div className="flex items-center gap-2 ml-auto text-xs font-medium opacity-80">
              <div 
                className="w-2.5 h-2.5 rounded-full animate-pulse" 
                style={{ backgroundColor: theme.primary_color }}
              />
              Live Theme Preview
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}