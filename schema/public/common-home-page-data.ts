import { z } from "zod";

export const CommonHomePageDataSchema = z.any();
export type CommonHomePageData = z.infer<typeof CommonHomePageDataSchema>;
