import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InfoIcon, Sliders } from "lucide-react";

import { ApiThemeConfig, ThemeColorKey } from "./types";

interface ThemeCustomizerProps {
  theme: Exclude<ApiThemeConfig, null>;
  onColorChange: (key: ThemeColorKey, value: string) => void;
}

const COLOR_KEYS: ThemeColorKey[] = [
  "primary_color",
  "secondary_color",
  "accent_color",
  "background_color",
  "foreground_color",
];

type LABEL_OBJECT = {
  title: string,
  tip: string
}

const LABELS: Record<ThemeColorKey, LABEL_OBJECT> = {
  primary_color: {
    title:"Primary Color",
    tip: "Main brand color, CTAs, buttons, icons, links",
  },
  secondary_color: {
    title:"Secondary Color",
    tip: "Accent brand color, eyebrows, badges, highlights",
  },
   accent_color: {
    title:"Accent Color",
    tip: "Card backgrounds, hover states, decorative selections, feature boxes",
  },
   background_color: {
    title:"Background Color",
    tip: "Website background, cards, forms, sections",
  },
   foreground_color: {
    title:"Foreground Color",
    tip: "Headings, body texts, icons, borders",
  },
};

const HEX_COLOR_REGEX = /^#([0-9A-F]{6})$/i;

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
        {COLOR_KEYS.map((key) => {
          const value = theme[key];
          const isValidHex = HEX_COLOR_REGEX.test(value);

          return (
            <div key={key} className="group flex flex-col gap-1">
              <Label className="text-md font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                {LABELS[key].title}
              </Label>
              <div className="flex">
                 <span className="bg-gray-100 text-black/60 items-center text-sm flex gap-3 rounded-full p-2 mb-2">
                  <InfoIcon size={15}/>
                 <span>{LABELS[key].tip}</span>
                 </span>
              </div>
             

              <div className="flex items-center gap-2">
                <div className="relative flex items-center justify-center h-10 w-12 rounded-md border border-inputfield bg-inputfield shadow-inner overflow-hidden">
                  <div
                    className="w-6 h-6 rounded shadow-sm transition-transform group-hover:scale-105"
                    style={{
                      backgroundColor: isValidHex ? value : "#000000",
                    }}
                  />

                  <input
                    type="color"
                    value={isValidHex ? value : "#000000"}
                    onChange={(e) =>
                      onColorChange(
                        key,
                        e.target.value.toUpperCase()
                      )
                    }
                    className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                  />
                </div>

                <Input
                  type="text"
                  value={value}
                  maxLength={7}
                  onChange={(e) => {
                    let input = e.target.value.toUpperCase();

                    if (
                      input.length > 0 &&
                      !input.startsWith("#")
                    ) {
                      input = `#${input}`;
                    }

                    if (
                      /^#?[0-9A-F]{0,6}$/i.test(
                        input.replace("#", "")
                      )
                    ) {
                      onColorChange(key, input);
                    }
                  }}
                  className="font-mono text-sm tracking-wide bg-card border-borderfield focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="#FFFFFF"
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}