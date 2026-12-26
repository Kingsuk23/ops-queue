import { getAssignments } from "@/actions/get-assgments";
import { useQuery } from "@tanstack/react-query";

export const useGetAssignments = ({
  assignment,
  priority,
}: {
  priority: number | null;
  assignment: string | null;
}) =>
  useQuery({
    queryKey: ["assignments", assignment, priority],
    queryFn: () => getAssignments({ assignment, priority }),

    refetchInterval: 1000,
  });
