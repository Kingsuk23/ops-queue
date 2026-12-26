import { capitalizeFirstLetter } from "@/lib/capitalize-first-latter";
import { cn } from "cn";

interface TaskCardProps {
  title: string;
  reason: string | null;
  status: "pending" | "assigned" | "unassigned";
  agentName: string;
}

const TaskCard = ({ status, title, reason, agentName }: TaskCardProps) => {
  return (
    <div className="bg-white rounded-lg w-full flex justify-between p-4 border border-neutral-200">
      <div className="flex flex-col">
        <p className="text-lg">{title}</p>
        <p className="text-sm text-neutral-700">{agentName}</p>
        {reason && (
          <span className="text-sm text-neutral-700">
            Unassigned reason:{reason}
          </span>
        )}
      </div>
      <div
        className={cn(
          "px-3 py-2 rounded-full w-fit text-xs h-fit",
          status === "pending" && "bg-yellow-100 text-yellow-500",
          status === "assigned" && "bg-green-100 text-green-500",
          status === "unassigned" && "bg-red-100 text-red-500",
        )}
      >
        {capitalizeFirstLetter(status)}
      </div>
    </div>
  );
};

export default TaskCard;
