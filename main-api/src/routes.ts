import {Router, Request} from "express";
import * as TransactionController from "./controller/transaction";

const routes: Router = Router();

routes.get("/transaction", async (req, res) => {
  try {
    const data = await TransactionController.SearchAllTransaction(req.query);

    return res.status(200).json(data);
  } catch(error) {
    console.log('error: ', error)
  }
  return res.status(500).json({failed: true});
});

routes.get("/transaction/:id", async (req, res) => {
  return res
    .status(200)
    .json(await TransactionController.GetTransactionById(req.params.id || ""));
});

routes.post("/transaction", async (req, res) => {
  try {
    const created = await TransactionController.CreateTransaction(req.body);
    if (created) {
      return res.status(200).json(created);
    }
  } catch (err) {}
  return res.status(500).json({failed: true});
});

routes.patch("/transaction/:id", async (req, res) => {
  try {
    const updated = await TransactionController.UpdateTransaction(
      req.params.id,
      req.body
    );
    if (updated) {
      return res.status(200).json(updated);
    }
  } catch (err) {}
  return res.status(500).json({failed: true});
});

routes.delete("/transaction/:id", async (req, res) => {
  try {
    const deleted = await TransactionController.DeleteTransactionById(
      req.params.id
    );
    if (deleted) {
      return res.status(200).json(deleted);
    }
  } catch (error) {}
  return res.status(500).json({failed: true});
});

export default routes;
