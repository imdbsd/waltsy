import {allTransactionCategory} from "./queries"
import DB from "../../db-client"

export const getAllTransactionCategory = async () => {
  try {
    const data = await allTransactionCategory.run(undefined, DB)
    console.log("data: ", data)
    return data
  } catch (error) {
    return []
  }
}
