import { fetchApi } from "@/lib/api/client";
import { apiResponse } from "@/types/result-type";
import { backendAssignmentZodInput } from "@/validator/assignment-zod-schema";

export const callAssignment = async ({
  task,
  signal,
}: {
  task: backendAssignmentZodInput;
  signal?: AbortSignal;
}): Promise<apiResponse<{ jobId: string }>> => {
  const res = await fetchApi<{ jobId: string }>("/api/assignment", {
    method: "POST",
    body: JSON.stringify({ ...task }),
    signal,
    headers: { "Content-Type": "application/json" },
  });

  return res;
};
