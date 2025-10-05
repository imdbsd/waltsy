import {getAllTransactionCategoryQuery} from "./queries"
import DB from "../../db-client"

export const GetAllTransactionCategory = async () => {
  try {
    const data = await getAllTransactionCategoryQuery.run(undefined, DB)
    return data
  } catch (error) {
    console.error("Error on `GetAllTransactionCategory` service: ", error)
    return []
  }
}
