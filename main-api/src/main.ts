import express, {type Express, Router} from "express"

const appRouter = Router()

appRouter.get("/", (req, res) => {
  res.status(200).json({
    name: "surya",
  })
})

const app: Express = express()

app.use(appRouter)

app.listen(3000, () => {
  console.info("APP IS RUNNING")
})
