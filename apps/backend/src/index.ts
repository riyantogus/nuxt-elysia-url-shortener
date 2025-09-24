import { Elysia } from "elysia";
import { urlShortenRoutes } from "./routes/shortener.route";
import { connectDB, disconnectDB } from "./config/database";

const app = new Elysia()
  .onStart(() => connectDB())
  .onStop(() => disconnectDB())
  .onError(({ error }) => {
    return new Response(error.toString());
  })
  .use(urlShortenRoutes)
  .get("/", () => "Hello Elysia")
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
