import type { Job } from "bullmq";

interface HealthCheckJobData {
	serviceId: string;
	url: string;
	timeoutMs?: number;
}

export async function healthcheckProcessor(job: Job<HealthCheckJobData>): Promise<void> {
	const { serviceId, url, timeoutMs = 10_000 } = job.data;

	console.log(`[healthcheck] Checking service ${serviceId}: ${url}`);

	const start = performance.now();

	try {
		const res = await fetch(url, {
			method: "HEAD",
			signal: AbortSignal.timeout(timeoutMs),
		});

		const responseTimeMs = Math.round(performance.now() - start);

		console.log(
			`[healthcheck] ${serviceId}: ${res.status} (${responseTimeMs}ms)`,
		);

		// TODO: Write HealthCheck record to DB
		// TODO: Update service status based on response
		// TODO: Create alert if status changed to down
	} catch (error) {
		const responseTimeMs = Math.round(performance.now() - start);
		const message = error instanceof Error ? error.message : "Unknown error";

		console.log(`[healthcheck] ${serviceId}: FAILED (${responseTimeMs}ms) - ${message}`);

		// TODO: Write failed HealthCheck record to DB
		// TODO: Update service status to "down"
		// TODO: Create alert for service down
	}

	await job.updateProgress(100);
}
