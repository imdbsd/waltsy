import * as v from "valibot";

export const TransactionFormSchema = v.object({
  title: v.pipe(v.string(), v.nonEmpty(), v.minLength(3, "Minimal")),
  description: v.nullish(v.pipe(v.string(), v.minLength(3, "Minimal"))),
  amount: v.pipe(v.number(), v.minValue(0)),
  categoryId: v.number(),
});

export const ParseTransactionFormSchema = (value: unknown) =>
  v.parse(TransactionFormSchema, value);

export type TransactionFormType = v.InferInput<typeof TransactionFormSchema>;

export type TransactionFormIssueType = v.InferIssue<
  typeof TransactionFormSchema
>;

export const SearchTransactionFormSchema = v.object({
  title: v.nullish(v.string(), ""),
  page: v.nullish(
    v.pipe(
      v.string(),
      v.transform((input) => parseInt(input)),
      v.number()
    ),
    "1"
  ),
  size: v.nullish(
    v.pipe(
      v.string(),
      v.transform((input) => parseInt(input)),
      v.number()
    ),
    "10"
  ),
});

export const ParseSearchTransactionFormSchema = (value: unknown) =>
  v.parse(SearchTransactionFormSchema, value);

export type SearchTransactionFormSchemaType = v.InferInput<
  typeof SearchTransactionFormSchema
>;
export type SearchTransactionFormSchemaIssueType = v.InferIssue<
  typeof SearchTransactionFormSchema
>;
