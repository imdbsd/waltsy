/** Types generated for queries found in "src/services/queries.ts" */

/** 'AllTransactionCategory' parameters type */
export type IAllTransactionCategoryParams = void;

/** 'AllTransactionCategory' return type */
export interface IAllTransactionCategoryResult {
  category_name: string;
  id: number;
}

/** 'AllTransactionCategory' query type */
export interface IAllTransactionCategoryQuery {
  params: IAllTransactionCategoryParams;
  result: IAllTransactionCategoryResult;
}

