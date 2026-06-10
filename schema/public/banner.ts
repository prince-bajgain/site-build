import {z} from "zod";

//Banner_Schema
export const BannerSchema = z.object({
    id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
    our_story_page: z.string().nullish(),
    rooms_page: z.string().nullish(),
    facilities_page: z.string().nullish(),
    gallery_page: z.string().nullish(),
    contact_page: z.string().nullish(),
    resturant_and_menu_page: z.string().nullish(),
});