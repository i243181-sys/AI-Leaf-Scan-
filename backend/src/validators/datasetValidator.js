import { z } from "zod";

export const datasetIdParamSchema = z.object({
  body: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  params: z.object({
    id: z.string().min(1).max(128),
  }),
});
