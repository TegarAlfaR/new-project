import { Elysia } from "elysia";
import { env } from "./config/env";
import { userRoutes } from "./routes/users";

const app = new Elysia()
  .get("/", () => ({ status: "ok" }))
  .use(userRoutes)
  .listen(env.PORT);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
