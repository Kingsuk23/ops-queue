import { NextResponse } from "next/server";

import { apiFailure, apiResponse } from "@/types/result-type";

import { STATUS } from "@/constant/response-status";
import { appError, fail } from "./result";

export const handleError = (error: unknown): apiFailure => {
  if (error instanceof appError) {
    return fail(error.code, error.message, error.details);
  }

  console.error("[unhandled]", error);
  return fail("INTERNAL_ERROR", "Something went wrong");
};

export const respond = <T>(body: apiResponse<T>) => {
  const status = body.success ? 200 : STATUS[body.error.code];
  return NextResponse.json(body, { status });
};
