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
          // Background Color: "Website background, cards, forms, sections"
          backgroundColor: theme.background_color,
          // Foreground Color: "Headings, body texts, icons, borders"
          color: theme.foreground_color,

          // Injected CSS variables for Tailwind sub-components if needed
          ["--primary" as any]: theme.primary_color,
          ["--secondary" as any]: theme.secondary_color,
          ["--accent" as any]: theme.accent_color,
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

        {/* Viewport Content */}
        <div className="p-8 space-y-6">
          <div className="space-y-3">
            {/* Secondary Color: "Accent brand color, eyebrows, badges, highlights" */}
            <div>
              <span
                className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-md inline-block"
                style={{
                  backgroundColor: theme.secondary_color,
                  color: theme.accent_color, 
                }}
              >
                Enterprise System Scope
              </span>
            </div>

            {/* Primary Color: "Main brand color, CTAs, buttons, icons, links" */}
            <h2
              className="text-3xl font-extrabold tracking-tight"
              style={{ color: theme.primary_color }}
            >
              Token-Driven Hierarchy
            </h2>

            {/* Foreground Color (Inherited): "Headings, body texts, icons, borders" */}
            <p className="max-w-md text-sm leading-relaxed opacity-90" style={{color: theme.foreground_color}}>
              This viewport interprets customized semantic tokens directly out of your local layout
              architecture. Watch how text components maintain strict readability standards.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            {/* Accent Color: "Card backgrounds, hover states, decorative selections, feature boxes" */}
            <div
              className="p-5 rounded-xl border border-current/10 space-y-3 shadow-sm transition-hover hover:opacity-90"
              style={{ backgroundColor: theme.secondary_color }}
            >
              <div
                className="h-2 w-12 rounded"
                style={{ backgroundColor: theme.primary_color }}
              />
              <h4 className="font-bold text-sm" style={{color: theme.accent_color}}>Dynamic Accent Box</h4>
              <p className="text-xs opacity-80 leading-normal" style={{color: theme.accent_color}}>
                Using accent configurations for isolated contextual structural wrappers.
              </p>
            </div>

            <div
              className="p-5 rounded-xl border border-current/10 space-y-3 shadow-sm opacity-80"
              style={{ backgroundColor: theme.secondary_color }}
            >
              <div 
                className="h-2 w-12 rounded" 
                style={{ backgroundColor: theme.accent_color }}
              />
              <h4 className="font-bold text-sm" style={{color: theme.accent_color}}>Performance Target</h4>
              <p className="text-xs opacity-80 leading-normal" style={{color: theme.accent_color}}>
                Cards leverage structural system shifts based on fallback hierarchies.
              </p>
            </div>
          </div>

          {/* Controls & CTAs Row */}
          <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-current/10 border-dashed">
            {/* Primary CTA Component */}
            <Button
              size="sm"
              className="shadow-sm font-semibold transition-transform active:scale-95"
              style={{ 
                backgroundColor: theme.primary_color,
                color: theme.foreground_color
              }}
            >
              Primary Action
            </Button>

            {/* Secondary Alt/Outline Action */}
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
              Live System Scope
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}