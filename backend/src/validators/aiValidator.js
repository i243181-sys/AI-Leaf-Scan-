import { z } from "zod";

export const predictionSchema = z.object({
  body: z
    .object({
      imageId: z.string().min(1).max(128).optional(),
      scanImageId: z.string().min(1).max(128).optional(),
      cropHint: z
        .enum(["Rice", "Other"])
        .optional(),
    })
    .strict()
    .refine((data) => data.imageId || data.scanImageId || data.cropHint, {
      message: "Provide imageId, scanImageId, or cropHint",
      path: ["scanImageId"],
    }),
  query: z.object({}).passthrough(),
  params: z.object({}).passthrough(),
});
