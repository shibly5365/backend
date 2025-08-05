import express from "express";
import ConnectDb from "./config/db.js";
import routing from "./routing/routingUser.js";

const app = express();
ConnectDb();

app.use(express.json())

app.use("/api/user",routing)


app.listen(3004, () => {
  console.log("server is running on 3004");
});
