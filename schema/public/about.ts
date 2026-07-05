import { z } from "zod";

//About_us
export const AboutUsSchema = z.object({
    id: z.number().nullish(),
    created_at: z.string().nullish(),
    updated_at: z.string().nullish(),

    banner_img: z.string().nullish(),
    banner_title: z.string().nullish(),

    title1: z.string().nullish(),
    title2: z.string().nullish(),

    section_img: z.string().nullish(),

    team_member_counts: z.string().nullish(),
    year_of_establishment: z.string().nullish(),
    happy_guests_count: z.string().nullish(),
    awards_count: z.string().nullish(),
});

export type AboutUs = z.infer<typeof AboutUsSchema>;

//Core_Value
export const CoreValueSchema = z.object({
    id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
    name: z.string(),
    description: z.string(),
    is_visible: z.boolean(),
});

export const CoreValuesListSchema = z.array(CoreValueSchema);

export type CoreValue = z.infer<typeof CoreValueSchema>;

//Team_Schema
export const TeamSchema = z.object({
    id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
    name: z.string(),
    position: z.string(),
    image: z.string(),
    is_visible: z.boolean(),
});

export const TeamListSchema = z.array(TeamSchema);

export type Team = z.infer<typeof TeamSchema>;