import express, { Express } from "express";
import dotenv from "dotenv";
import path from "path";
import cors, { CorsOptions } from "cors";
import { Spell } from "./types";
import { connect, getSpells } from "./database";
import { spellsRouter } from "./routers/spellsRouter";

dotenv.config();

const app : Express = express();

app.set("view engine", "ejs");

const options: CorsOptions = {
    origin: "http://localhost:5173",
    methods: "GET,POST,PUT,DELETE"
}
app.use(cors(options));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("views", path.join(__dirname, "views"));

app.set("port", process.env.PORT ?? 3000);

app.use("/spells", spellsRouter());

app.listen(app.get("port"), async() => {
    await connect();
    console.log("Server started on http://localhost:" + app.get("port"));
});

