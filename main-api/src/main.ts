import express, {type Express, Router} from "express"
import routes from "./routes"

const app: Express = express()


app.use(express.json());
app.use(routes)

app.listen(3000, () => {
  console.info("APP IS RUNNING")
})
