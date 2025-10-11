import {
  createNewTransactionMutation,
  ICreateNewTransactionMutationParams,
  searchAllTransactionQuery,
  getTransactionByIdQuery,
  IGetTransactionByIdQueryParams,
  updateTransactionMutation,
  IUpdateTransactionMutationParams,
  IDeleteTransactionByIdMutationParams,
  deleteTransactionByIdMutation,
  ISearchAllTransactionQueryParams,
} from "./queries"
import DB from "../../db-client"

export const SearchAllTransaction = async (params: ISearchAllTransactionQueryParams) => {
  try {
    const data = await searchAllTransactionQuery.run(params, DB)
    return data
  } catch (error) {
    console.error("Error on `SearchAllTransaction` service: ", error)
    return []
  }
}

export const GetTransactionById = async (
  params: IGetTransactionByIdQueryParams
) => {
  try {
    const data = await getTransactionByIdQuery.run(params, DB)

    const transaction = data[0] ?? null
    return transaction
  } catch (error) {
    console.error("Error on `SearchAllTransaction` service: ", error)
    return null
  }
}

export const CreateNewTransaction = async (
  params: ICreateNewTransactionMutationParams
) => {
  try {
    const data = await createNewTransactionMutation.run(params, DB)

    return data[0]
  } catch (error) {
    console.error("Error on `CreateNewTransaction` service: ", error)
    return null
  }
}

export const UpdateTransaction = async (
  params: IUpdateTransactionMutationParams
) => {
  try {
    const data = await updateTransactionMutation.run(params, DB)

    return data[0]
  } catch (error) {
    console.error("Error on `UpdateTransaction` service: ", error)
    return null
  }
}
export const DeleteTransactionById = async (
  params: IDeleteTransactionByIdMutationParams
) => {
  try {
    const data = await deleteTransactionByIdMutation.run(params, DB)

    return data[0]
  } catch (error) {
    console.error("Error on `DeleteTransactionById` service: ", error)
    return null
  }
}
