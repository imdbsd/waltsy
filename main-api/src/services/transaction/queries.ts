/** Types generated for queries found in "src/services/transaction/queries.sql" */
import { PreparedQuery } from '@pgtyped/runtime';

export type NumberOrString = number | string;

/** 'SearchAllTransactionQuery' parameters type */
export interface ISearchAllTransactionQueryParams {
  limit?: NumberOrString | null | void;
  offset?: NumberOrString | null | void;
  title?: string | null | void;
}

/** 'SearchAllTransactionQuery' return type */
export interface ISearchAllTransactionQueryResult {
  amount: string;
  category_name: string;
  created_at: Date | null;
  description: string | null;
  id: string;
  short_id: string;
  title: string;
  total_count: string | null;
}

/** 'SearchAllTransactionQuery' query type */
export interface ISearchAllTransactionQueryQuery {
  params: ISearchAllTransactionQueryParams;
  result: ISearchAllTransactionQueryResult;
}

const searchAllTransactionQueryIR: any = {"usedParamSet":{"title":true,"limit":true,"offset":true},"params":[{"name":"title","required":false,"transform":{"type":"scalar"},"locs":[{"a":303,"b":308}]},{"name":"limit","required":false,"transform":{"type":"scalar"},"locs":[{"a":554,"b":559}]},{"name":"offset","required":false,"transform":{"type":"scalar"},"locs":[{"a":568,"b":574}]}],"statement":"WITH filtered AS (\n    SELECT\n        t.id,\n        t.title,\n        t.description,\n        t.amount,\n        tc.category_name,\n        created_at,\n        short_id\n    FROM\n        transactions t\n        LEFT JOIN transaction_category tc ON t.category_id = tc.id\n    WHERE\n        t.title ILIKE '%' || :title || '%'\n    ORDER BY\n        t.created_at DESC\n)\nSELECT\n    f.*,\n    c.total_count\nFROM\n    filtered f\n    CROSS JOIN (\n        SELECT\n            COUNT(*) AS total_count\n        FROM\n            filtered) c\nORDER BY\n    f.created_at DESC\nLIMIT :limit OFFSET :offset"};

/**
 * Query generated from SQL:
 * ```
 * WITH filtered AS (
 *     SELECT
 *         t.id,
 *         t.title,
 *         t.description,
 *         t.amount,
 *         tc.category_name,
 *         created_at,
 *         short_id
 *     FROM
 *         transactions t
 *         LEFT JOIN transaction_category tc ON t.category_id = tc.id
 *     WHERE
 *         t.title ILIKE '%' || :title || '%'
 *     ORDER BY
 *         t.created_at DESC
 * )
 * SELECT
 *     f.*,
 *     c.total_count
 * FROM
 *     filtered f
 *     CROSS JOIN (
 *         SELECT
 *             COUNT(*) AS total_count
 *         FROM
 *             filtered) c
 * ORDER BY
 *     f.created_at DESC
 * LIMIT :limit OFFSET :offset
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

const createNewTransactionMutationIR: any = {"usedParamSet":{"transaction":true},"params":[{"name":"transaction","required":false,"transform":{"type":"pick_tuple","keys":[{"name":"id","required":false},{"name":"title","required":false},{"name":"description","required":false},{"name":"amount","required":false},{"name":"categoryId","required":false},{"name":"shortId","required":false}]},"locs":[{"a":126,"b":137}]}],"statement":"WITH inserted AS (\nINSERT INTO transactions(id, title, description, amount, category_id, short_id)\n        VALUES\n            :transaction\n        RETURNING\n            id, title, description, amount, category_id, created_at, short_id)\n        SELECT\n            i.id,\n            i.title,\n            i.description,\n            i.amount,\n            tc.category_name,\n            i.created_at,\n            i.short_id\n        FROM\n            inserted i\n            LEFT JOIN transaction_category tc ON i.category_id = tc.id"};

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
 *             LEFT JOIN transaction_category tc ON i.category_id = tc.id
 * ```
 */
export const createNewTransactionMutation = new PreparedQuery<ICreateNewTransactionMutationParams,ICreateNewTransactionMutationResult>(createNewTransactionMutationIR);


/** 'UpdateTransactionMutation' parameters type */
export interface IUpdateTransactionMutationParams {
  amount?: NumberOrString | null | void;
  categoryId?: number | null | void;
  description?: string | null | void;
  id?: string | null | void;
  title?: string | null | void;
}

/** 'UpdateTransactionMutation' return type */
export interface IUpdateTransactionMutationResult {
  amount: string;
  category_name: string;
  created_at: Date | null;
  description: string | null;
  id: string;
  short_id: string;
  title: string;
}

/** 'UpdateTransactionMutation' query type */
export interface IUpdateTransactionMutationQuery {
  params: IUpdateTransactionMutationParams;
  result: IUpdateTransactionMutationResult;
}

const updateTransactionMutationIR: any = {"usedParamSet":{"title":true,"description":true,"amount":true,"categoryId":true,"id":true},"params":[{"name":"title","required":false,"transform":{"type":"scalar"},"locs":[{"a":143,"b":148}]},{"name":"description","required":false,"transform":{"type":"scalar"},"locs":[{"a":173,"b":184}]},{"name":"amount","required":false,"transform":{"type":"scalar"},"locs":[{"a":204,"b":210}]},{"name":"categoryId","required":false,"transform":{"type":"scalar"},"locs":[{"a":235,"b":245}]},{"name":"id","required":false,"transform":{"type":"scalar"},"locs":[{"a":276,"b":278}]}],"statement":"                                                                    \nWITH updated AS (\n    UPDATE\n        transactions\n    SET\n        title = :title,\n        description = :description,\n        amount = :amount,\n        category_id = :categoryId\n    WHERE\n        short_id = :id\n    RETURNING\n        id,\n        title,\n        description,\n        amount,\n        category_id,\n        short_id,\n        created_at\n)\nSELECT\n    u.id,\n    u.title,\n    u.description,\n    u.amount,\n    tc.category_name,\n    u.created_at,\n    u.short_id\nFROM\n    updated u\n    LEFT JOIN transaction_category tc ON u.category_id = tc.id"};

/**
 * Query generated from SQL:
 * ```
 *                                                                     
 * WITH updated AS (
 *     UPDATE
 *         transactions
 *     SET
 *         title = :title,
 *         description = :description,
 *         amount = :amount,
 *         category_id = :categoryId
 *     WHERE
 *         short_id = :id
 *     RETURNING
 *         id,
 *         title,
 *         description,
 *         amount,
 *         category_id,
 *         short_id,
 *         created_at
 * )
 * SELECT
 *     u.id,
 *     u.title,
 *     u.description,
 *     u.amount,
 *     tc.category_name,
 *     u.created_at,
 *     u.short_id
 * FROM
 *     updated u
 *     LEFT JOIN transaction_category tc ON u.category_id = tc.id
 * ```
 */
export const updateTransactionMutation = new PreparedQuery<IUpdateTransactionMutationParams,IUpdateTransactionMutationResult>(updateTransactionMutationIR);


/** 'DeleteTransactionByIdMutation' parameters type */
export interface IDeleteTransactionByIdMutationParams {
  id?: string | null | void;
}

/** 'DeleteTransactionByIdMutation' return type */
export interface IDeleteTransactionByIdMutationResult {
  amount: string;
  category_name: string;
  created_at: Date | null;
  description: string | null;
  id: string;
  short_id: string;
  title: string;
  updated_at: Date | null;
}

/** 'DeleteTransactionByIdMutation' query type */
export interface IDeleteTransactionByIdMutationQuery {
  params: IDeleteTransactionByIdMutationParams;
  result: IDeleteTransactionByIdMutationResult;
}

const deleteTransactionByIdMutationIR: any = {"usedParamSet":{"id":true},"params":[{"name":"id","required":false,"transform":{"type":"scalar"},"locs":[{"a":68,"b":70}]}],"statement":"WITH deleted AS (\n    DELETE FROM transactions\n    WHERE short_id = :id\n    RETURNING\n        id,\n        title,\n        description,\n        amount,\n        category_id,\n        short_id,\n        created_at,\n        updated_at\n)\nSELECT\n    d.id,\n    d.title,\n    d.description,\n    d.amount,\n    tc.category_name,\n    d.short_id,\n    d.created_at,\n    d.updated_at\nFROM\n    deleted d\n    LEFT JOIN transaction_category tc ON d.category_id = tc.id"};

/**
 * Query generated from SQL:
 * ```
 * WITH deleted AS (
 *     DELETE FROM transactions
 *     WHERE short_id = :id
 *     RETURNING
 *         id,
 *         title,
 *         description,
 *         amount,
 *         category_id,
 *         short_id,
 *         created_at,
 *         updated_at
 * )
 * SELECT
 *     d.id,
 *     d.title,
 *     d.description,
 *     d.amount,
 *     tc.category_name,
 *     d.short_id,
 *     d.created_at,
 *     d.updated_at
 * FROM
 *     deleted d
 *     LEFT JOIN transaction_category tc ON d.category_id = tc.id
 * ```
 */
export const deleteTransactionByIdMutation = new PreparedQuery<IDeleteTransactionByIdMutationParams,IDeleteTransactionByIdMutationResult>(deleteTransactionByIdMutationIR);


