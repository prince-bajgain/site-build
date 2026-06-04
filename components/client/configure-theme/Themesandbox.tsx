import { Button } from "@/components/ui/button";
import { Eye, Monitor } from "lucide-react";

import { ApiThemeConfig } from "./types";

interface ThemeSandboxProps {
  theme: Exclude<ApiThemeConfig, null>;
}

export default function ThemeSandbox({ theme }: ThemeSandboxProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground px-1">
        <Eye className="w-4 h-4" />
        <span className="font-medium">
          Sandbox Scope (Semantic Execution Sandbox)
        </span>
      </div>

      <div
        className="rounded-xl border border-border shadow-xl overflow-hidden min-h-115 transition-all duration-300"
        style={{
          backgroundColor: theme.background_color,
          color: theme.foreground_color,

          // CSS variables
          ["--primary" as any]: theme.primary_color,
          ["--secondary" as any]: theme.secondary_color,
          ["--accent" as any]: theme.accent_color,
        }}
      >
        {/* Window Titlebar */}
        <div className="flex items-center justify-between border-b px-6 py-3 bg-neutral-400/5 dark:bg-neutral-900/40 backdrop-blur border-inherit">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />

            <span className="text-xs font-mono tracking-tight opacity-40 ml-4">
              https://yourplatform.dev/preview
            </span>
          </div>

          <Monitor className="w-4 h-4 opacity-30" />
        </div>

        {/* Viewport Content */}
        <div className="p-8 space-y-6">
          <div className="space-y-2">
            <span
              className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-md"
              style={{
                backgroundColor: `${theme.primary_color}15`,
                color: theme.primary_color,
              }}
            >
              Enterprise System Scope
            </span>

            <h2
              className="text-3xl font-extrabold tracking-tight mt-2"
              style={{ color: theme.primary_color }}
            >
              Token-Driven Hierarchy
            </h2>

            <p className="max-w-md text-sm leading-relaxed opacity-80">
              This viewport interprets customized semantic tokens directly out of your local layout
              architecture. Watch how text components maintain strict readability standards.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div
              className="p-4 rounded-lg border border-inherit space-y-2"
              style={{ backgroundColor: theme.accent_color }}
            >
              <div
                className="h-2 w-12 rounded"
                style={{ backgroundColor: theme.primary_color }}
              />
              <div className="h-4 w-3/4 rounded bg-black/10" />
              <div className="h-3 w-1/2 rounded bg-black/5" />
            </div>

            <div
              className="p-4 rounded-lg border border-inherit space-y-2"
              style={{ backgroundColor: theme.secondary_color }}
            >
              <div className="h-2 w-12 rounded bg-black/20" />
              <div className="h-4 w-5/6 rounded bg-black/10" />
              <div className="h-3 w-2/3 rounded bg-black/5" />
            </div>
          </div>

          {/* Controls Row */}
          <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-inherit border-dashed">
            <Button
              size="sm"
              className="text-white shadow-sm"
              style={{ backgroundColor: theme.primary_color }}
            >
              Primary Component
            </Button>

            <Button
              size="sm"
              variant="outline"
              className="border-border"
              style={{ backgroundColor: theme.secondary_color }}
            >
              Secondary Alt
            </Button>

            <div className="flex items-center gap-2 ml-auto text-xs font-medium opacity-75">
              <div className="w-2.5 h-2.5 rounded-full animate-pulse bg-green-500" />
              Live System Scope
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}