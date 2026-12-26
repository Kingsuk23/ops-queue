"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "./button";
import { clearAssignments } from "@/actions/clear-assignment";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";

const DeleteAssignment = () => {
  const queryClient = useQueryClient();
  const { isPending, mutate } = useMutation({
    mutationFn: clearAssignments,
    onSuccess: (result) => {
      if (!result?.success) {
        toast.error("Failed to clear queue");
        return;
      }
      toast.success("Queue cleared successfully");
      queryClient.invalidateQueries({ queryKey: ["assignments"] });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  return (
    <Button
      variant="destructive"
      className="w-full h-10"
      onClick={() => mutate()}
    >
      {isPending && <Loader className="animate-spin" />} Clear
    </Button>
  );
};

export default DeleteAssignment;
