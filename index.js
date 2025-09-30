import Fastify from "fastify";
import hours from "./data/hours.js";
import menu from "./data/menu.js";

const app = Fastify();
const port = 3000;

app.get("/", async (req, reply) => {
    return "Server is up!";
});

app.get("/menu", async (req, reply) => {
    reply.send(menu);
});

app.get("/hours", async (req, reply) => {
    reply.send(hours);
});

await app.listen({ port });
console.log('Web server is listening at http://localhost:' + port);