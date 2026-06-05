import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sliders } from "lucide-react";

import { ApiThemeConfig, ThemeColorKey } from "./types";

interface ThemeCustomizerProps {
  theme: Exclude<ApiThemeConfig, null>;
  onColorChange: (key: ThemeColorKey, value: string) => void;
}

function getReadableLabel(key: ThemeColorKey): string {
  switch (key) {
    case "primary_color":
      return "Primary Brand (Theme Main)";
    case "secondary_color":
      return "Secondary Sub-brand";
    case "accent_color":
      return "Accent Color";
    case "background_color":
      return "Background Color";
    case "foreground_color":
      return "Foreground Color";
  }
}

export default function ThemeCustomizer({
  theme,
  onColorChange,
}: ThemeCustomizerProps) {
  return (
    <Card className="border border-border shadow-sm bg-card">
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg flex items-center gap-2">
          <Sliders className="h-4 w-4 text-muted-foreground" />
          Semantic System Map
        </CardTitle>
        <CardDescription>
          Updates underlying component hooks across both dark/light profiles.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        {(Object.keys(theme) as ThemeColorKey[]).map((key) => {
          const value = theme[key];

          return (
            <div key={key} className="space-y-2 group">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                {getReadableLabel(key)}
              </Label>

              <div className="flex items-center gap-2 relative">
                <div className="relative flex items-center justify-center h-10 w-12 rounded-md border border-inputfield bg-inputfield shadow-inner overflow-hidden cursor-pointer">
                  <div
                    className="w-6 h-6 rounded shadow-sm transition-transform group-hover:scale-105"
                    style={{ backgroundColor: value }}
                  />

                  <input
                    type="color"
                    value={value}
                    onChange={(e) =>
                      onColorChange(key, e.target.value)
                    }
                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                  />
                </div>

                <Input
                  type="text"
                  value={value.toUpperCase()}
                  onChange={(e) =>
                    onColorChange(key, e.target.value)
                  }
                  className="font-mono text-sm tracking-wide bg-card border-borderfield focus-visible:ring-1 focus-visible:ring-ring"
                  maxLength={7}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}