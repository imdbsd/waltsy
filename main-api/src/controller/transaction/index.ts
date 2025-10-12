import * as TransactionService from "../../services/transaction/service";
import {
  TransactionFormIssueType,
  ParseTransactionFormSchema,
  ParseSearchTransactionFormSchema,
} from "../../schemas/transaction";
import {generateShortId, generateUUID} from "../../utils/idGenerator";
import {flattenVError} from "../../utils/parseError";
import {ISearchAllTransactionQueryResult} from "../../services/transaction/queries";

export const SearchAllTransaction = async (form: unknown) => {
  const params = ParseSearchTransactionFormSchema(form);
  const offset =
    (params.page > 0 ? params.page - 1 : params.page) * params.size;
  const transactionsData = await TransactionService.SearchAllTransaction({
    title: params.title,
    limit: params.size,
    offset,
  });

  const [totalCount, transactions] = transactionsData.reduce<
    [number, Omit<ISearchAllTransactionQueryResult, "total_count">[]]
  >(
    ([total, data], {total_count, ...transaction}) => {
      const totalData = (() => {
        if (total > 0) {
          return total;
        }
        const parsed = total_count ? parseInt(total_count) : 0;
        return Number.isNaN(parsed) ? 0 : parsed;
      })();

      return [totalData, [...data, transaction]];
    },
    [0, []]
  );

  return {
    cursorInfo: {
      page: params.page,
      size: params.size,
      hasMore: offset + params.size < totalCount,
      totalCount,
    },
    data: transactions,
  };
};

export const GetTransactionById = async (id: string) => {
  const transaction = await TransactionService.GetTransactionById({id});

  return transaction;
};

export const CreateTransaction = async (form: unknown) => {
  try {
    const formData = ParseTransactionFormSchema(form);
    const created = await TransactionService.CreateNewTransaction({
      transaction: {
        id: generateUUID(),
        title: formData.title,
        description: formData.description,
        amount: formData.amount,
        categoryId: formData.categoryId,
        shortId: generateShortId(),
      },
    });

    if (created) {
      return created;
    }
  } catch (e) {
    const error = flattenVError<TransactionFormIssueType, unknown>(e);
  }

  return null;
};

export const UpdateTransaction = async (id: string, form: unknown) => {
  try {
    const formData = ParseTransactionFormSchema(form);
    const updated = await TransactionService.UpdateTransaction({
      id,
      title: formData.title,
      description: formData.description,
      amount: formData.amount,
      categoryId: formData.categoryId,
    });

    if (updated) {
      return updated;
    }
  } catch (e) {
    const error = flattenVError<TransactionFormIssueType, unknown>(e);
  }
  return null;
};

export const DeleteTransactionById = async (id: string) => {
  const data = await TransactionService.DeleteTransactionById({id});
  return data;
};
