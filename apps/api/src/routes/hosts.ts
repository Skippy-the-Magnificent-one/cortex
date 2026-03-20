import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { CreateHostSchema, UpdateHostSchema } from "@cortex/shared";
import { db } from "../db/index.js";
import { hosts } from "../db/schema.js";

const hostsRouter = new Hono();

hostsRouter.get("/", async (c) => {
	const result = await db.select().from(hosts);
	return c.json({ data: result });
});

hostsRouter.get("/:id", async (c) => {
	const { id } = c.req.param();
	const [result] = await db.select().from(hosts).where(eq(hosts.id, id));
	if (!result) {
		return c.json({ error: "Not found", message: "Host not found", statusCode: 404 }, 404);
	}
	return c.json({ data: result });
});

hostsRouter.post("/", async (c) => {
	const body = await c.req.json();
	const parsed = CreateHostSchema.safeParse(body);
	if (!parsed.success) {
		return c.json(
			{ error: "Validation error", message: parsed.error.message, statusCode: 400 },
			400,
		);
	}
	const [result] = await db.insert(hosts).values(parsed.data).returning();
	return c.json({ data: result }, 201);
});

hostsRouter.put("/:id", async (c) => {
	const { id } = c.req.param();
	const body = await c.req.json();
	const parsed = UpdateHostSchema.safeParse(body);
	if (!parsed.success) {
		return c.json(
			{ error: "Validation error", message: parsed.error.message, statusCode: 400 },
			400,
		);
	}
	const [result] = await db
		.update(hosts)
		.set(parsed.data)
		.where(eq(hosts.id, id))
		.returning();
	if (!result) {
		return c.json({ error: "Not found", message: "Host not found", statusCode: 404 }, 404);
	}
	return c.json({ data: result });
});

hostsRouter.delete("/:id", async (c) => {
	const { id } = c.req.param();
	const [result] = await db.delete(hosts).where(eq(hosts.id, id)).returning();
	if (!result) {
		return c.json({ error: "Not found", message: "Host not found", statusCode: 404 }, 404);
	}
	return c.json({ data: result });
});

export { hostsRouter };
