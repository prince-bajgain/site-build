import { z } from "zod"

export const pageSEOSchema = z.object({
  metaHeading: z.string().min(5, "Heading too short"),
  metaDescription: z.string().min(10, "Description too short"),
  focusedKeyword: z.string().min(2),
  urlSlug: z.string().startsWith("/"),
})

export const globalSEOSchema = z.object({
  siteName: z.string().min(2),
  siteDescription: z.string().min(10),
  keywords: z.string(),
})

export const advancedSEOSchema = z.object({
  robots: z.string(),
  canonical: z.string().url().optional().or(z.literal("")),
  schema: z.string(),
})