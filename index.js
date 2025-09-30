// web server
import Fastify from "fastify";

// ui
import ejs from 'ejs';
import fastifyView from "@fastify/view";

// data
import hours from "./data/hours.js";
import menu from "./data/menu.js";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const app = Fastify();
const port = 3000;

app.register(fastifyView, {
    engine: {
        ejs: ejs
    }
});

app.get("/", async (req, reply) => {
    return reply.view("views/index.ejs", { name: "Our Restaurant" });
});

app.get("/menu", async (req, reply) => {
    return reply.view("views/menu.ejs", { menu });
});

app.get("/hours", async (req, reply) => {
    return reply.view("views/hours.ejs", { hours, days });
});

app.listen({ port }, (error, addres) => {
    if (error) throw error;
    console.log('Web server is listening at http://localhost:' + port);
});
