import {Router, Request} from "express"
import * as TransactionController from "./controller/transaction"

const routes: Router = Router()

routes.get("/transaction", async (req, res) => {
  return res
    .status(200)
    .json(await TransactionController.SearchAllTransaction())
})

routes.get("/transaction/:id", async (req, res) => {
  return res
    .status(200)
    .json(await TransactionController.GetTransactionById(req.params.id || ""))
})

routes.post("/transaction", async (req, res) => {
  try {
    const created = await TransactionController.CreateTransaction(req.body)
    if (created) {
      return res.status(200).json(created)
    }
  } catch (err) {
  }
  return res.status(500).json({failed: true})
})

export default routes
