import { createNextMQHandler } from "@nextmq/sdk/next";
import { assignmentWorker } from "@/jobs/assignment";

export const runtime = "nodejs";

export const { GET, POST } = createNextMQHandler({
  workers: [assignmentWorker],
});
