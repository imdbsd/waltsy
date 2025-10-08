import * as TransactionService from "../../services/transaction/service"
import {
  CreateTransactionFormIssueType,
  ParseCreateTransactionFormSchema,
} from "../../schemas/transaction"
import {generateShortId, generateUUID} from "../../utils/idGenerator"
import { flattenVError } from "../../utils/parseError"

export const SearchAllTransaction = async () => {
  const transactions = await TransactionService.SearchAllTransaction()

  return transactions
}

export const GetTransactionById = async (id: string) => {
  const transaction = await TransactionService.GetTransactionById({id})

  return transaction
}

export const CreateTransaction = async (form: unknown) => {
  try {
    const formData = ParseCreateTransactionFormSchema(form)
    const created = await TransactionService.CreateNewTransaction({
      transaction: {
        id: generateUUID(),
        title: formData.title,
        description: formData.description,
        amount: formData.amount,
        categoryId: formData.categoryId,
        shortId: generateShortId(),
      },
    })

    if (created) {
      return created
    }
  } catch (e) {
    const error = flattenVError<CreateTransactionFormIssueType , unknown>(e)
  }

  return null
}
