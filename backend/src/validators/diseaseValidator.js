import { z } from "zod";

const severity = z.enum(["High", "Medium", "Low", "None", "Unknown"]);
const stringList = z.array(z.string().trim().min(1).max(300)).max(20);

const diseaseBody = z
  .object({
    crop: z.string().trim().min(2).max(80),
    disease: z.string().trim().min(2).max(120),
    severity,
    warningLevel: z.string().trim().min(2).max(120),
    symptoms: stringList.default([]),
    causes: stringList.default([]),
    treatment: stringList.default([]),
    prevention: stringList.default([]),
  })
  .strict();

export const listDiseasesSchema = z.object({
  body: z.object({}).passthrough(),
  query: z.object({
    crop: z.string().trim().min(1).max(80).optional(),
    severity: severity.optional(),
    search: z.string().trim().min(1).max(120).optional(),
  }),
  params: z.object({}).passthrough(),
});

export const diseaseIdParamSchema = z.object({
  body: z.object({}).passthrough(),
  query: z.object({}).passthrough(),
  params: z.object({
    id: z.string().trim().min(1).max(160),
  }),
});

export const createDiseaseSchema = z.object({
  body: diseaseBody,
  query: z.object({}).passthrough(),
  params: z.object({}).passthrough(),
});

export const updateDiseaseSchema = z.object({
  body: diseaseBody.partial().refine((value) => Object.keys(value).length > 0, "At least one field is required"),
  query: z.object({}).passthrough(),
  params: z.object({
    id: z.string().trim().min(1).max(160),
  }),
});
