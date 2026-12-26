import { z } from "zod";

export const assignmentZodSchema = z.object({
  title: z.string().min(3),
  priority: z.number(),
  skill: z.enum(["api", "ui", "data", "security"]),
  effortPoints: z.number(),
});
export const backendAssignmentZodSchema = assignmentZodSchema.extend({
  idempotencyKey: z.uuid(),
});

export type AssignmentZodInput = z.infer<typeof assignmentZodSchema>;
export type backendAssignmentZodInput = z.infer<
  typeof backendAssignmentZodSchema
>;
