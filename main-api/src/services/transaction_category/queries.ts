import {sql} from "@pgtyped/runtime"
import {IAllTransactionCategoryQuery} from './queries.types'

export const allTransactionCategory = sql<
  IAllTransactionCategoryQuery
>`select id, category_name from transaction_category`;

