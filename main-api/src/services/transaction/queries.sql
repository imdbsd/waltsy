/* @name SearchAllTransactionQuery */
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
    LEFT JOIN transaction_category tc ON t.category_id = tc.id;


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

