export type ThemeColorKey =
  | "primary_color"
  | "secondary_color"
  | "accent_color"
  | "background_color"
  | "foreground_color";

export type ApiThemeConfig = {
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  background_color: string;
  foreground_color: string;
} | null;

export const DEFAULT_THEME: Exclude<ApiThemeConfig, null> = {
  primary_color: "#491A53",
  secondary_color: "#FFF1E9",
  accent_color: "#F5F5F5",
  background_color: "#FDFDFD",
  foreground_color: "#101828",
};