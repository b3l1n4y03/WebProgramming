import express, {Express, Request, Response} from "express";
import { Planet, Todo } from "./types";

const app : Express = express();
const hostname : string = "127.0.0.1";
const port : number = 3000;

const data : Planet[] = [
    {   
        name: "Mercury",
        radius: 2439
    },
    {   
        name: "Venus",
        radius: 6051
    },
    {   
        name: "Earth",
        radius: 6378
    },
];

app.get("/", (req: Request, res: Response) => {
    res.type("html");
    res.send("hello <strong>world</strong>")
});

app.use((req : Request, res: Response) => {
    res.type("text/html");
    res.status(404);
    res.send("404 - not found.")
});

app.get("/getData",(req,res)=>{
    res.type("application/json");
    res.json(data);
})

app.get("/todos", async (req : Request, res: Response) => {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos");
    if (!response.ok) {
        const todos : Todo[] = await response.json();
        res.type("application/json");
        res.json(todos);
    } else {
        res.type("json");
        res.json({error: "Could not fetch todos"});
    }
});

app.listen(port, hostname, ()=> {
    console.log(`[server] http://${hostname}:${port} has started`)
})

export {}