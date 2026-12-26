import { db } from "@/db";
import { agentTable, assignmentTable } from "@/db/schema";
import { Job, Queue, Worker } from "@nextmq/sdk";
import { and, asc, eq, gte, sql } from "drizzle-orm";

type assignmentDataType = {
  assignmentId: number;
  skill: string;
  effortPoints: number;
};

export const assignmentQueue = new Queue<assignmentDataType>("assignments");

export const assignmentWorker = new Worker<assignmentDataType>(
  "assignments",
  async (job: Job<assignmentDataType>) => {
    const { assignmentId, effortPoints, skill } = job.data;

    await db.transaction(async (tx) => {
      const [agentAvailable] = await tx
        .select({ id: agentTable.id })
        .from(agentTable)
        .where(
          and(
            sql`${agentTable.skills} ? ${skill}`,
            gte(agentTable.capacity, effortPoints),
          ),
        )
        .for("update")
        .orderBy(asc(agentTable.capacity), asc(agentTable.id))
        .limit(1);

      if (!agentAvailable) {
        const [assignment] = await tx
          .update(assignmentTable)
          .set({
            status: "unassigned",
            unsigned_reason: "No agent has this skill or capacity",
          })
          .where(eq(assignmentTable.id, assignmentId))
          .returning({ id: assignmentTable.id });
        return { assignment };
      }

      const [assignment] = await tx
        .update(assignmentTable)
        .set({
          assign_agent_id: agentAvailable.id,
          status: "assigned",
        })
        .where(eq(assignmentTable.id, assignmentId))
        .returning({ id: assignmentTable.id });
      return { assignment };
    });
  },
);
