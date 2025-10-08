import * as v from "valibot"

export const CreateTransactionFormSchema = v.object({
  title: v.pipe(v.string(), v.nonEmpty(), v.minLength(3, "Minimal")),
  description: v.nullish(v.pipe(v.string(), v.minLength(3, "Minimal"))),
  amount: v.pipe(v.number(), v.minValue(0)),
  categoryId: v.number(),
})

export const ParseCreateTransactionFormSchema = (value: unknown) =>
  v.parse(CreateTransactionFormSchema, value)

export type CreateTransactionFormType = v.InferInput<
  typeof CreateTransactionFormSchema
>

export type CreateTransactionFormIssueType = v.InferIssue<
  typeof CreateTransactionFormSchema
>
