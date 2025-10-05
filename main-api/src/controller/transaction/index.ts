import * as TransactionService from "../../services/transaction/service"
import {ParseCreateTransactionFormSchema} from "../../schemas/transaction"
import {generateShortId, generateUUID} from "../../utils/idGenerator"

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
    console.log('formData: ',formData)
    if (formData.success) {
      const created = await TransactionService.CreateNewTransaction({
        transaction: {
          id: generateUUID(),
          title: formData.output.title,
          description: formData.output.description,
          amount: formData.output.amount,
          categoryId: formData.output.categoryId,
          shortId: generateShortId(),
        },
      })

      if (created) {
        return created
      }
      
    }
    console.log('error: ', formData.issues)
  } catch {console.log('ser')}

  return null
}
