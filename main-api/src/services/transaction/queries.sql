/* @name SearchAllTransactionQuery */
WITH filtered AS (
    SELECT
        t.id,
        t.title,
        t.description,
        t.amount,
        tc.category_name,
        created_at,
        short_id
    FROM
        transactions t
        LEFT JOIN transaction_category tc ON t.category_id = tc.id
    WHERE
        t.title ILIKE '%' || :title || '%'
    ORDER BY
        t.created_at DESC
)
SELECT
    f.*,
    c.total_count
FROM
    filtered f
    CROSS JOIN (
        SELECT
            COUNT(*) AS total_count
        FROM
            filtered) c
ORDER BY
    f.created_at DESC
LIMIT :limit OFFSET :offset;


/* @name GetTransactionByIdQuery */
SELECT
    t.id,
    t.title,
    t.description,
    t.amount,
    tc.category_name,
    t.created_at,
    t.short_id
FROM
    transactions t
    LEFT JOIN transaction_category tc ON t.category_id = tc.id
WHERE
    t.short_id = :id;


/*
 @name CreateNewTransactionMutation
 @param transaction -> (id, title, description, amount, categoryId, shortId)
 */
WITH inserted AS (
INSERT INTO transactions(id, title, description, amount, category_id, short_id)
        VALUES
            :transaction
        RETURNING
            id, title, description, amount, category_id, created_at, short_id)
        SELECT
            i.id,
            i.title,
            i.description,
            i.amount,
            tc.category_name,
            i.created_at,
            i.short_id
        FROM
            inserted i
            LEFT JOIN transaction_category tc ON i.category_id = tc.id;


/* @name UpdateTransactionMutation */
/* @param transaction -> (title, description, amount, categoryId) */
WITH updated AS (
    UPDATE
        transactions
    SET
        title = :title,
        description = :description,
        amount = :amount,
        category_id = :categoryId
    WHERE
        short_id = :id
    RETURNING
        id,
        title,
        description,
        amount,
        category_id,
        short_id,
        created_at
)
SELECT
    u.id,
    u.title,
    u.description,
    u.amount,
    tc.category_name,
    u.created_at,
    u.short_id
FROM
    updated u
    LEFT JOIN transaction_category tc ON u.category_id = tc.id;


/* @name DeleteTransactionByIdMutation */
WITH deleted AS (
    DELETE FROM transactions
    WHERE short_id = :id
    RETURNING
        id,
        title,
        description,
        amount,
        category_id,
        short_id,
        created_at,
        updated_at
)
SELECT
    d.id,
    d.title,
    d.description,
    d.amount,
    tc.category_name,
    d.short_id,
    d.created_at,
    d.updated_at
FROM
    deleted d
    LEFT JOIN transaction_category tc ON d.category_id = tc.id;

