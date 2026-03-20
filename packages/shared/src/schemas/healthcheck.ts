import { z } from "zod";

export const HealthCheckSchema = z.object({
	id: z.string().uuid(),
	serviceId: z.string().uuid(),
	status: z.enum(["healthy", "unhealthy", "timeout"]),
	responseTimeMs: z.number().int().nonnegative().nullable(),
	statusCode: z.number().int().nullable(),
	errorMessage: z.string().nullable(),
	checkedAt: z.string().datetime(),
});

export type HealthCheck = z.infer<typeof HealthCheckSchema>;
