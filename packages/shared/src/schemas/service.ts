import { z } from "zod";

export const ServiceStatus = z.enum(["up", "down", "unknown"]);
export type ServiceStatus = z.infer<typeof ServiceStatus>;

export const ServiceSchema = z.object({
	id: z.string().uuid(),
	name: z.string().min(1),
	url: z.string().url(),
	status: ServiceStatus.default("unknown"),
	hostId: z.string().uuid().nullable(),
	port: z.number().int().positive().nullable(),
	protocol: z.string().default("http"),
	tags: z.array(z.string()).default([]),
	lastCheckedAt: z.string().datetime().nullable(),
	createdAt: z.string().datetime(),
	updatedAt: z.string().datetime(),
});

export const CreateServiceSchema = ServiceSchema.omit({
	id: true,
	createdAt: true,
	updatedAt: true,
	lastCheckedAt: true,
	status: true,
}).partial({
	hostId: true,
	port: true,
	protocol: true,
	tags: true,
});

export const UpdateServiceSchema = CreateServiceSchema.partial();

export type Service = z.infer<typeof ServiceSchema>;
export type CreateService = z.infer<typeof CreateServiceSchema>;
export type UpdateService = z.infer<typeof UpdateServiceSchema>;
