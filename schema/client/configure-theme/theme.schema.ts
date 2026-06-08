import {z} from "zod";

export const ThemeSettingsSchema = z.object({
    primary_color: z.string(),
    secondary_color: z.string(),
    background_color: z.string(),
    accent_color: z.string(),
    foreground_color: z.string(),
});