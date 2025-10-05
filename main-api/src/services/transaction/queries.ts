/** Types generated for queries found in "src/services/transaction/queries.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type NumberOrString = number | string;

/** 'SearchAllTransactionQuery' parameters type */
export type ISearchAllTransactionQueryParams = void;

/** 'SearchAllTransactionQuery' return type */
export interface ISearchAllTransactionQueryResult {
  amount: string;
  category_name: string;
  created_at: Date | null;
  description: string | null;
  id: string;
  short_id: string;
  title: string;
}

/** 'SearchAllTransactionQuery' query type */
export interface ISearchAllTransactionQueryQuery {
  params: ISearchAllTransactionQueryParams;
  result: ISearchAllTransactionQueryResult;
}

const searchAllTransactionQueryIR: any = {"usedParamSet":{},"params":[],"statement":"SELECT\n    t.id,\n    t.title,\n    t.description,\n    t.amount,\n    tc.category_name,\n    created_at,\n    short_id\nFROM\n    transactions t\n    LEFT JOIN transaction_category tc ON t.category_id = tc.id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     t.id,
 *     t.title,
 *     t.description,
 *     t.amount,
 *     tc.category_name,
 *     created_at,
 *     short_id
 * FROM
 *     transactions t
 *     LEFT JOIN transaction_category tc ON t.category_id = tc.id
 * ```
 */
export const searchAllTransactionQuery = new PreparedQuery<ISearchAllTransactionQueryParams,ISearchAllTransactionQueryResult>(searchAllTransactionQueryIR);


/** 'GetTransactionByIdQuery' parameters type */
export interface IGetTransactionByIdQueryParams {
  id?: string | null | void;
}

/** 'GetTransactionByIdQuery' return type */
export interface IGetTransactionByIdQueryResult {
  amount: string;
  category_name: string;
  created_at: Date | null;
  description: string | null;
  id: string;
  short_id: string;
  title: string;
}

/** 'GetTransactionByIdQuery' query type */
export interface IGetTransactionByIdQueryQuery {
  params: IGetTransactionByIdQueryParams;
  result: IGetTransactionByIdQueryResult;
}

const getTransactionByIdQueryIR: any = {"usedParamSet":{"id":true},"params":[{"name":"id","required":false,"transform":{"type":"scalar"},"locs":[{"a":228,"b":230}]}],"statement":"SELECT\n    t.id,\n    t.title,\n    t.description,\n    t.amount,\n    tc.category_name,\n    t.created_at,\n    t.short_id\nFROM\n    transactions t\n    LEFT JOIN transaction_category tc ON t.category_id = tc.id\nWHERE\n    t.short_id = :id"};

/**
 * Query generated from SQL:
 * ```
 * SELECT
 *     t.id,
 *     t.title,
 *     t.description,
 *     t.amount,
 *     tc.category_name,
 *     t.created_at,
 *     t.short_id
 * FROM
 *     transactions t
 *     LEFT JOIN transaction_category tc ON t.category_id = tc.id
 * WHERE
 *     t.short_id = :id
 * ```
 */
export const getTransactionByIdQuery = new PreparedQuery<IGetTransactionByIdQueryParams,IGetTransactionByIdQueryResult>(getTransactionByIdQueryIR);


/** 'CreateNewTransactionMutation' parameters type */
export interface ICreateNewTransactionMutationParams {
  transaction: {
    id: string | null | void,
    title: string | null | void,
    description: string | null | void,
    amount: NumberOrString | null | void,
    categoryId: number | null | void,
    shortId: string | null | void
  };
}

/** 'CreateNewTransactionMutation' return type */
export interface ICreateNewTransactionMutationResult {
  amount: string;
  category_name: string;
  created_at: Date | null;
  description: string | null;
  id: string;
  short_id: string;
  title: string;
}

/** 'CreateNewTransactionMutation' query type */
export interface ICreateNewTransactionMutationQuery {
  params: ICreateNewTransactionMutationParams;
  result: ICreateNewTransactionMutationResult;
}

const createNewTransactionMutationIR: any = {"usedParamSet":{"transaction":true},"params":[{"name":"transaction","required":false,"transform":{"type":"pick_tuple","keys":[{"name":"id","required":false},{"name":"title","required":false},{"name":"description","required":false},{"name":"amount","required":false},{"name":"categoryId","required":false},{"name":"shortId","required":false}]},"locs":[{"a":126,"b":137}]}],"statement":"WITH inserted AS (\nINSERT INTO transactions(id, title, description, amount, category_id, short_id)\n        VALUES\n            :transaction\n        RETURNING\n            id, title, description, amount, category_id, created_at, short_id)\n        SELECT\n            i.id,\n            i.title,\n            i.description,\n            i.amount,\n            tc.category_name,\n            i.created_at,\n            i.short_id\n        FROM\n            inserted i\n        LEFT JOIN transaction_category tc ON i.category_id = tc.id"};

/**
 * Query generated from SQL:
 * ```
 * WITH inserted AS (
 * INSERT INTO transactions(id, title, description, amount, category_id, short_id)
 *         VALUES
 *             :transaction
 *         RETURNING
 *             id, title, description, amount, category_id, created_at, short_id)
 *         SELECT
 *             i.id,
 *             i.title,
 *             i.description,
 *             i.amount,
 *             tc.category_name,
 *             i.created_at,
 *             i.short_id
 *         FROM
 *             inserted i
 *         LEFT JOIN transaction_category tc ON i.category_id = tc.id
 * ```
 */
export const createNewTransactionMutation = new PreparedQuery<ICreateNewTransactionMutationParams,ICreateNewTransactionMutationResult>(createNewTransactionMutationIR);


