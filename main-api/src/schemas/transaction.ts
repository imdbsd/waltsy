import * as v from "valibot"

export const TransactionFormSchema = v.object({
  title: v.pipe(v.string(), v.nonEmpty(), v.minLength(3, "Minimal")),
  description: v.nullish(v.pipe(v.string(), v.minLength(3, "Minimal"))),
  amount: v.pipe(v.number(), v.minValue(0)),
  categoryId: v.number(),
})

export const ParseTransactionFormSchema = (value: unknown) =>
  v.parse(TransactionFormSchema, value)

export type TransactionFormType = v.InferInput<
  typeof TransactionFormSchema
>

export type TransactionFormIssueType = v.InferIssue<
  typeof TransactionFormSchema
>