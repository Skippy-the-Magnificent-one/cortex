import { Worker } from "bullmq";
import { Redis } from "ioredis";
import { discoveryProcessor } from "./jobs/discovery.js";
import { healthcheckProcessor } from "./jobs/healthcheck.js";

const redisUrl = process.env.REDIS_URL ?? "redis://localhost:6379";
const connection = new Redis(redisUrl, { maxRetriesPerRequest: null });

const discoveryWorker = new Worker("discovery", discoveryProcessor, {
	connection: { host: connection.options.host, port: connection.options.port },
});
const healthcheckWorker = new Worker("healthcheck", healthcheckProcessor, {
	connection: { host: connection.options.host, port: connection.options.port },
});

function setupGracefulShutdown(workers: Worker[]) {
	const shutdown = async () => {
		console.log("[worker] Shutting down...");
		await Promise.all(workers.map((w) => w.close()));
		process.exit(0);
	};
	process.on("SIGTERM", shutdown);
	process.on("SIGINT", shutdown);
}

setupGracefulShutdown([discoveryWorker, healthcheckWorker]);

console.log("[worker] Cortex worker started");
console.log("[worker] Queues: discovery, healthcheck");
