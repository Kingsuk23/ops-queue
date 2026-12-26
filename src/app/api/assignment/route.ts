import { db } from "@/db";
import { assignmentTable } from "@/db/schema";
import { assignmentQueue } from "@/jobs/assignment";
import { respond } from "@/lib/api/response";
import { appError, fail, ok } from "@/lib/api/result";
import { backendAssignmentZodSchema } from "@/validator/assignment-zod-schema";
import { eq } from "drizzle-orm";

import { NextRequest } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();

    const { data, error } = backendAssignmentZodSchema.safeParse(body);

    if (error) {
      return respond(fail("VALIDATION_ERROR", "Invalid user input"));
    }

    const { effortPoints, idempotencyKey, priority, skill, title } = data;

    const [assignment] = await db
      .select({
        title: assignmentTable.title,
        unsigned_reason: assignmentTable.unsigned_reason,
        status: assignmentTable.status,
      })
      .from(assignmentTable)
      .where(eq(assignmentTable.idempotency_key, idempotencyKey))
      .limit(1);

    if (assignment) return respond(ok(assignment));

    const [assignmentCreate] = await db
      .insert(assignmentTable)
      .values({
        title,
        skill,
        effort: effortPoints,
        priority,
        status: "pending",
        idempotency_key: idempotencyKey,
      })
      .returning({ id: assignmentTable.id });

    const job = await assignmentQueue.add(
      "assignment",
      {
        assignmentId: assignmentCreate.id,
        effortPoints,
        skill,
      },
      { priority: data.priority },
    );
    console.log(job);
    return respond(ok({ jobId: job.id }));
  } catch (error) {
    if (error instanceof appError) {
      return respond(fail(error.code, error.message, error.details));
    }

    console.error("[unhandled]", error);
    return respond(fail("INTERNAL_ERROR", "Something went wrong"));
  }
};
