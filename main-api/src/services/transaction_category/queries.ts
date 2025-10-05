/** Types generated for queries found in "src/services/transaction_category/queries.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

/** 'GetAllTransactionCategoryQuery' parameters type */
export type IGetAllTransactionCategoryQueryParams = void;

/** 'GetAllTransactionCategoryQuery' return type */
export interface IGetAllTransactionCategoryQueryResult {
  category_name: string;
  id: number;
}

/** 'GetAllTransactionCategoryQuery' query type */
export interface IGetAllTransactionCategoryQueryQuery {
  params: IGetAllTransactionCategoryQueryParams;
  result: IGetAllTransactionCategoryQueryResult;
}

const getAllTransactionCategoryQueryIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    id,\n    category_name\nFROM\n    transaction_category"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     id,
 *     category_name
 * FROM
 *     transaction_category
 * ```
 */
export const getAllTransactionCategoryQuery = new PreparedQuery<IGetAllTransactionCategoryQueryParams,IGetAllTransactionCategoryQueryResult>(getAllTransactionCategoryQueryIR);


