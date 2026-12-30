import * as z from "zod";

export const postNoteSchema = z.object({
  note: z
    .string()
    .trim()
    .min(5, "Note must be 5 or more charcters")
    .max(1000, "Note must be less than 1000 characters "),
});

export const webhookResponseSchema = z.object({
  status: z.literal("success"),
  extractedData: z
    .object({
      skills: z.array(z.string()).default([]),
      projects: z.array(z.string()).default([]),
      interests: z.array(z.string()).default([]),
      dropped_items: z.array(z.string()).default([]),
      career_goal: z.string().nullable().default(""),
    })
    .passthrough(),
});
