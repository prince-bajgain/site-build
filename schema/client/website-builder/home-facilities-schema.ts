import z from "zod";

export const homeFacilitySchema = z.object({
    id: z.number(),
    created_at: z.string(),
    updated_at: z.string(),
    name: z.string(),
    image: z.string(),
    is_visible: z.boolean(),
})

export const homeFacilitiesSchema = z.array(homeFacilitySchema)

export type HomeFacility = z.infer<typeof homeFacilitySchema>
export type HomeFacilities = z.infer<typeof homeFacilitiesSchema>