"use client";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { useGetAssignments } from "@/queries/get-assgements";
import CountCard from "./count-card";
import TaskCard from "./task-card";
import { useEffect, useState } from "react";
import { PRIORITY, SKILLS } from "@/constant/form-field-value";
import toast from "react-hot-toast";
import { Loader } from "lucide-react";

const AssigmentList = () => {
  const [filter, setFilter] = useState<{
    priority: null | number;
    assignment: null | string;
  }>({
    priority: null,
    assignment: null,
  });

  const { data, error, isError, isPending } = useGetAssignments(filter);

  useEffect(() => {
    if (isError) {
      toast.error(error.message);
    }
    if (data && !data?.success) toast.error(data?.error?.message as string);
  }, [data, data?.success, isError, error]);

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-75 w-full">
        <Loader className="animate-spin" />
      </div>
    );
  }

  if (!data?.success)
    return (
      <h1 className="text-3xl font-semibold">
        There is no data please add one
      </h1>
    );
  return (
    <>
      <div className=" flex items-center gap-2 flex-wrap">
        <CountCard title="Total Assignment" count={data.data.total} />
        <CountCard title="Total Assigned" count={data.data.assigned_count} />
        <CountCard
          title="Total Unassigned"
          count={data.data.unassigned_count}
        />
      </div>
      <p className="text-sm text-neutral-700">Filter </p>
      <div className="flex gap-4 items-center">
        <Select
          value={filter.priority === null ? "any" : String(filter.priority)}
          onValueChange={(value) =>
            setFilter((prev) => ({
              ...prev,
              priority: !value || value === "any" ? null : Number(value),
            }))
          }
        >
          <SelectTrigger className="max-w-36 w-full h-10 bg-white">
            <SelectValue defaultValue="any" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="any">Any</SelectItem>
              {PRIORITY.map(({ label, value }) => (
                <SelectItem value={String(value)} key={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
        <Select
          value={filter.assignment === null ? "any" : filter.assignment}
          onValueChange={(value) =>
            setFilter((prev) => ({
              ...prev,
              assignment: !value || value === "any" ? null : value,
            }))
          }
        >
          <SelectTrigger className="max-w-36 w-full h-10 bg-white">
            <SelectValue placeholder="Select priority level" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="any">Any</SelectItem>
              {SKILLS.map(({ label, value }) => (
                <SelectItem value={String(value)} key={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col space-y-2 max-h-75 overflow-y-auto">
        {data.data.assignment.map((item, idx) => (
          <TaskCard
            title={item.title ?? ""}
            status={item.status}
            reason={item.unsigned_reason}
            agentName={item.agent_name ?? ""}
            key={idx}
          />
        ))}
      </div>
    </>
  );
};

export default AssigmentList;
