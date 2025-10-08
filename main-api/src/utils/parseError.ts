import {flatten, InferIssue, unknown} from "valibot"

export const flattenVError = <TIssue = unknown, T = unknown>(
  error: T
): TIssue | T => {
  if (
    error instanceof Object &&
    "issues" in error &&
    error.issues instanceof Array
  ) {
    return flatten(error.issues as any) as TIssue
  }
  return error
}
