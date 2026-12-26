"use server";

import { db } from "@/db";
import { assignmentTable } from "@/db/schema";
import { handleError } from "@/lib/api/response";
import { fail, ok } from "@/lib/api/result";

export const clearAssignments = async () => {
  try {
    const deleteAssignments = await db
      .delete(assignmentTable)
      .returning({ id: assignmentTable.id });

    if (!deleteAssignments) {
      return fail("BAD_REQUEST", "Unable to delete your assignment");
    }
    return ok(deleteAssignments);
  } catch (error) {
    return handleError(error);
  }
};
