import express, { Express } from "express";
import reizenRouter from "./reizen_api";

const app: Express = express();
const port = 3000;

app.use(express.json());
app.use("/api", reizenRouter);

app.listen(port, () => {
  console.log(`[server] http://localhost:${port}/api`);
});
