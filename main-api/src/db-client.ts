import {Pool} from "pg"

const client = new Pool({
  host: "localhost",
  port: 5432,
  user: "myuser",
  database: "mydb",
  password: "mypassword",
})

client.on("connect", () => {
  console.log("✅ New client connected to PostgreSQL");
});

export default client
