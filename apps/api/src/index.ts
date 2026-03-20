import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { health } from "./routes/health.js";
import { hostsRouter } from "./routes/hosts.js";
import { servicesRouter } from "./routes/services.js";

const app = new Hono();

app.use("*", logger());
app.use(
	"*",
	cors({
		origin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
	}),
);

app.route("/health", health);
app.route("/api/services", servicesRouter);
app.route("/api/hosts", hostsRouter);

app.get("/", (c) => {
	return c.json({ name: "cortex-api", version: "0.0.1" });
});

const port = Number(process.env.PORT) || 3000;

export default {
	port,
	fetch: app.fetch,
};

console.log(`Cortex API running on http://localhost:${port}`);
