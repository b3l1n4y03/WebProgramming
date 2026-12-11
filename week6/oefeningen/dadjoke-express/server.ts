import express, { Express, Request, Response } from "express";
import path from "path";
import fetch from "node-fetch";

const app: Express = express();
const port = 3000;

async function getDadJokeJson() {
  const response = await fetch("https://icanhazdadjoke.com/", {
    headers: { Accept: "application/json" },
  });
  return response.json();
}

app.get("/joke/json", async (req: Request, res: Response) => {
  try {
    const jokeData = await getDadJokeJson();
    res.json(jokeData);
  } catch {
    res.status(500).json({ error: "Failed to fetch dad joke" });
  }
});

app.get("/joke/html", async (req: Request, res: Response) => {
  res.type("text/html");
  try {
    const jokeData = await getDadJokeJson();
    res.sendFile(path.join(__dirname, "public", "joke.html"));
  } catch {
    res.status(500).sendFile(path.join(__dirname, "public", "error.html"));
  }
});

app.use("/public", express.static(path.join(__dirname, "public")));

app.listen(port, () => {
  console.log(`[server] http://localhost:${port}/`);
});
