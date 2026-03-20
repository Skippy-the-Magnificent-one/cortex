import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { CreateServiceSchema, UpdateServiceSchema } from "@cortex/shared";
import { db } from "../db/index.js";
import { services } from "../db/schema.js";

const servicesRouter = new Hono();

servicesRouter.get("/", async (c) => {
	const result = await db.select().from(services);
	return c.json({ data: result });
});

servicesRouter.get("/:id", async (c) => {
	const { id } = c.req.param();
	const [result] = await db.select().from(services).where(eq(services.id, id));
	if (!result) {
		return c.json({ error: "Not found", message: "Service not found", statusCode: 404 }, 404);
	}
	return c.json({ data: result });
});

servicesRouter.post("/", async (c) => {
	const body = await c.req.json();
	const parsed = CreateServiceSchema.safeParse(body);
	if (!parsed.success) {
		return c.json(
			{ error: "Validation error", message: parsed.error.message, statusCode: 400 },
			400,
		);
	}
	const [result] = await db.insert(services).values(parsed.data).returning();
	return c.json({ data: result }, 201);
});

servicesRouter.put("/:id", async (c) => {
	const { id } = c.req.param();
	const body = await c.req.json();
	const parsed = UpdateServiceSchema.safeParse(body);
	if (!parsed.success) {
		return c.json(
			{ error: "Validation error", message: parsed.error.message, statusCode: 400 },
			400,
		);
	}
	const [result] = await db
		.update(services)
		.set(parsed.data)
		.where(eq(services.id, id))
		.returning();
	if (!result) {
		return c.json({ error: "Not found", message: "Service not found", statusCode: 404 }, 404);
	}
	return c.json({ data: result });
});

servicesRouter.delete("/:id", async (c) => {
	const { id } = c.req.param();
	const [result] = await db.delete(services).where(eq(services.id, id)).returning();
	if (!result) {
		return c.json({ error: "Not found", message: "Service not found", statusCode: 404 }, 404);
	}
	return c.json({ data: result });
});

export { servicesRouter };
