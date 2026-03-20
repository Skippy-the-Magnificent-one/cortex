import { z } from "zod";

export const AlertSeverity = z.enum(["info", "warning", "critical"]);
export type AlertSeverity = z.infer<typeof AlertSeverity>;

export const AlertSchema = z.object({
	id: z.string().uuid(),
	serviceId: z.string().uuid().nullable(),
	hostId: z.string().uuid().nullable(),
	severity: AlertSeverity,
	title: z.string().min(1),
	message: z.string(),
	acknowledged: z.boolean().default(false),
	acknowledgedAt: z.string().datetime().nullable(),
	resolvedAt: z.string().datetime().nullable(),
	createdAt: z.string().datetime(),
});

export type Alert = z.infer<typeof AlertSchema>;
