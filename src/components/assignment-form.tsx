"use client";

import { Controller, useForm } from "react-hook-form";
import { Input } from "./input";
import {
  assignmentZodSchema,
  type AssignmentZodInput,
} from "@/validator/assignment-zod-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useCallback, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { EFFORT_POINTS, PRIORITY, SKILLS } from "@/constant/form-field-value";
import { Button } from "./button";
import { Loader } from "lucide-react";
import { callAssignment } from "@/services/assigment-api-call";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const AssignmentForm = ({
  onOpenChange,
}: {
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const [key, setKey] = useState(() => crypto.randomUUID());
  const queryClient = useQueryClient();

  const {
    handleSubmit,
    register,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AssignmentZodInput>({
    resolver: zodResolver(assignmentZodSchema),
    defaultValues: {
      effortPoints: 1,
      priority: 1,
      skill: "api",
      title: "",
    },
  });

  const onSubmit = useCallback(
    async (data: AssignmentZodInput) => {
      const res = await callAssignment({
        task: { ...data, idempotencyKey: key },
      });

      if (!res.success) {
        toast.error(res.error.message);
      }
      reset();
      setKey(crypto.randomUUID());
      onOpenChange(false);
      queryClient.invalidateQueries({
        queryKey: ["assignments"],
      });
    },
    [key, reset, onOpenChange, queryClient],
  );

  return (
    <form className="flex flex-col space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="w-full flex flex-col space-y-2">
        <label htmlFor="title" className="text-sm text-neutral-700">
          Title
        </label>
        <Input
          id="title"
          placeholder="Ex: Production API timeout"
          {...register("title")}
          className="w-full h-10"
        />
      </div>
      <div className="w-full flex flex-col space-y-2">
        <label htmlFor="priority" className="text-sm text-neutral-700">
          Priority
        </label>
        <Controller
          control={control}
          name="priority"
          render={({ field }) => (
            <Select
              value={String(field.value)}
              onValueChange={(value) => field.onChange(Number(value))}
            >
              <SelectTrigger
                className="w-full h-10"
                aria-invalid={errors.priority ? true : false}
                id="priority"
              >
                <SelectValue placeholder="Select priority level" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {PRIORITY.map(({ label, value }, idx) => (
                    <SelectItem value={String(value)} key={idx}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
      </div>
      <div className="w-full flex flex-col space-y-2">
        <label htmlFor="effortPoints" className="text-sm text-neutral-700">
          Task difficulty
        </label>
        <Controller
          control={control}
          name="effortPoints"
          render={({ field }) => (
            <Select
              value={String(field.value)}
              onValueChange={(value) => field.onChange(Number(value))}
            >
              <SelectTrigger
                className="w-full h-10"
                aria-invalid={errors.effortPoints ? true : false}
                id="effortPoints"
              >
                <SelectValue placeholder="Select difficulty level" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {EFFORT_POINTS.map(({ label, value }, idx) => (
                    <SelectItem value={String(value)} key={idx}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
      </div>
      <div className="w-full flex flex-col space-y-2">
        <label htmlFor="skill" className="text-sm text-neutral-700">
          Skill
        </label>
        <Controller
          control={control}
          name="skill"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger
                className="w-full h-10"
                aria-invalid={errors.skill ? true : false}
                id="skill"
              >
                <SelectValue placeholder="Select a skill" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {SKILLS.map(({ label, value }, idx) => (
                    <SelectItem value={value} key={idx}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
      </div>

      <Button className="h-10 w-full">
        {isSubmitting && <Loader className="animate-spin" />}Assignat
      </Button>
    </form>
  );
};

export default AssignmentForm;
