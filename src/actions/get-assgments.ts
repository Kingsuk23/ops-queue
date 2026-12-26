"use server";
import { db } from "@/db";
import { agentTable, assignmentTable } from "@/db/schema";
import { handleError } from "@/lib/api/response";
import { ok } from "@/lib/api/result";
import { and, count, desc, eq } from "drizzle-orm";

export const getAssignments = async ({
  assignment: assignment_filter,
  priority,
}: {
  priority: number | null;
  assignment: string | null;
}) => {
  try {
    const [totalAssignmentsCount] = await db
      .select({ total: count() })
      .from(assignmentTable)
      .where(
        and(
          priority != null ? eq(assignmentTable.priority, priority) : undefined,
          assignment_filter != null
            ? eq(assignmentTable.skill, assignment_filter)
            : undefined,
        ),
      );

    const [totalAssignedCount] = await db
      .select({ total: count() })
      .from(assignmentTable)
      .where(
        and(
          priority != null ? eq(assignmentTable.priority, priority) : undefined,
          assignment_filter != null
            ? eq(assignmentTable.skill, assignment_filter)
            : undefined,
          eq(assignmentTable.status, "assigned"),
        ),
      );

    const [totalUnassignedCount] = await db
      .select({ total: count() })
      .from(assignmentTable)
      .where(
        and(
          priority != null ? eq(assignmentTable.priority, priority) : undefined,
          assignment_filter != null
            ? eq(assignmentTable.skill, assignment_filter)
            : undefined,
          eq(assignmentTable.status, "unassigned"),
        ),
      );

    const assignment = await db
      .select({
        id: assignmentTable.id,
        title: assignmentTable.title,
        status: assignmentTable.status,
        unsigned_reason: assignmentTable.unsigned_reason,
        agent_name: agentTable.name,
      })
      .from(assignmentTable)
      .leftJoin(agentTable, eq(assignmentTable.assign_agent_id, agentTable.id))
      .where(
        and(
          priority != null ? eq(assignmentTable.priority, priority) : undefined,
          assignment_filter != null
            ? eq(assignmentTable.skill, assignment_filter)
            : undefined,
        ),
      )
      .orderBy(desc(assignmentTable.created));

    const data = {
      total: totalAssignmentsCount.total,
      assigned_count: totalAssignedCount.total,
      unassigned_count: totalUnassignedCount.total,
      assignment,
    };

    return ok({ ...data });
  } catch (error) {
    return handleError(error);
  }
};
