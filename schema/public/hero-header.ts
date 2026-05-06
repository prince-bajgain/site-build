import { z } from "zod"

export const HeroHeaderSchema = z.object({
  id: z.number(),

  created_at: z.string(),
  updated_at: z.string(),

  logo: z.string().nullable(),

  title: z.string(),
  sub_title: z.string(),

  background_image: z.string().optional().nullable(),
})

export type HeroHeader = z.infer<typeof HeroHeaderSchema>

export const GetHeroHeaderResponseSchema = z.object({
  status: z.string(),
  message: z.string(),
  data: HeroHeaderSchema,
})

export type GetHeroHeaderResponse = z.infer<
  typeof GetHeroHeaderResponseSchema
>