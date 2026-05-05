import { z } from "zod";

//About_us
export const AboutUsSchema = z.object({
    id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),

    banner_img: z.string().nullable(),
    banner_title: z.string(),

    title1: z.string(),
    title2: z.string().nullable(),

    section_img: z.string().nullable(),

    team_member_counts: z.number(),
    year_of_establishment: z.number(),
    happy_guests_count: z.number(),
    awards_count: z.number(),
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