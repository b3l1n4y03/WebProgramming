import express, { Express, Request, Response } from "express";
import path from "path";
import fetch from "node-fetch";

const app: Express = express();

const hostname: string = "127.0.0.1";
const port: number = 3000;

app.use("/public", express.static(path.join(__dirname, "public")));

const thisisme = {
  name: "Belinay",
  age: 22,
  profilePic: "/public/Noot_emoji.png",
};

let pikachu: any = null;

async function fetchPikachu() {
  try {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
    const data = await response.json();
    pikachu = data;
  } catch (err) {
    pikachu = null;
    console.error("Failed to fetch pikachu data:", err);
  }
}
fetchPikachu();

app.get("/", (req: Request, res: Response) => {
  res.type("text/html");
  res.send(`
    <html>
      <head><title>Hello Express App</title></head>
      <body>
        <h1>Hello Express App</h1>
        <p>Welcome to my first Express application!</p>
      </body>
    </html>
  `);
});

app.get("/whoami", (req: Request, res: Response) => {
  res.type("text/html");
  res.send(`
    <html>
      <head><title>Who Am I</title></head>
      <body>
        <h1>Who Am I?</h1>
        <p>My name is ${thisisme.name} and I am ${thisisme.age} years old.</p>
        <img src="${thisisme.profilePic}" alt="Profile picture" style="max-width:200px;" />
      </body>
    </html>
  `);
});

app.get("/whoamijson", (req: Request, res: Response) => {
  res.json(thisisme);
});

app.get("/pikachujson", (req: Request, res: Response) => {
  if (pikachu) {
    res.json(pikachu);
  } else {
    res.status(500).json({ error: "Pikachu data not available" });
  }
});

app.get("/pikachuhtml", (req: Request, res: Response) => {
  if (!pikachu) {
    res.status(500).send("Pikachu data not available");
    return;
  }
  const { name, id, weight, sprites } = pikachu;
  res.type("text/html");
  res.send(`
    <html>
      <head><title>Pikachu Info</title></head>
      <body>
        <h1>${name.charAt(0).toUpperCase() + name.slice(1)}</h1>
        <p>ID: ${id}</p>
        <p>Weight: ${weight}</p>
        <div>
          <img src="${sprites.front_default}" alt="Pikachu front" style="width:150px;"/>
          <img src="${sprites.back_default}" alt="Pikachu back" style="width:150px;"/>
        </div>
      </body>
    </html>
  `);
});

function getRandomColor(): string {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

app.get("/randomcolor", (req: Request, res: Response) => {
  const color = getRandomColor();
  res.type("text/html");
  res.send(`
    <html>
      <head><title>Random Color</title></head>
      <body style="background-color: ${color}; color: #fff; text-align: center; padding-top: 20vh;">
        <h1>Random Color</h1>
        <p>The background color is <strong>${color}</strong></p>
        <a href="/randomcolor" style="color:#fff;">Try another color</a>
      </body>
    </html>
  `);
});

app.use((req: Request, res: Response) => {
  res.status(404);
  res.type("text/html");
  res.send(`
    <html>
      <head><title>404 Not Found</title></head>
      <body style="text-align:center; padding-top:10vh;">
        <h1>404 - Page Not Found</h1>
        <p>Sorry, the page you requested does not exist.</p>
        <a href="/">Go back to homepage</a>
      </body>
    </html>
  `);
});

app.listen(port, hostname, () =>
  console.log(`[server] http://${hostname}:${port}/`)
);
