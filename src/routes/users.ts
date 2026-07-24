import { Elysia, t } from "elysia";
import { db } from "../db";
import { users } from "../db/schema";
import { eq } from "drizzle-orm";

export const userRoutes = new Elysia({ prefix: "/users" })
  .get("/", async () => {
    return await db.select().from(users);
  })
  .post("/", async ({ body }) => {
    const result = await db.insert(users).values({
      name: body.name,
      email: body.email,
    });
    return { success: true, insertId: result[0].insertId };
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String({ format: 'email' }),
    })
  })
  .get("/:id", async ({ params, set }) => {
    const id = parseInt(params.id, 10);
    if (isNaN(id)) {
      set.status = 400;
      return { error: "Invalid user ID" };
    }
    const result = await db.select().from(users).where(eq(users.id, id));
    if (result.length === 0) {
      set.status = 404;
      return { error: "User not found" };
    }
    return result[0];
  });
