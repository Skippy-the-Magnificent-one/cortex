import { z } from "zod";

export const HostStatus = z.enum(["up", "down", "unknown"]);
export type HostStatus = z.infer<typeof HostStatus>;

export const HostSchema = z.object({
	id: z.string().uuid(),
	name: z.string().min(1),
	hostname: z.string().min(1),
	ipAddress: z.string().ip(),
	status: HostStatus.default("unknown"),
	os: z.string().nullable(),
	arch: z.string().nullable(),
	tags: z.array(z.string()).default([]),
	lastSeenAt: z.string().datetime().nullable(),
	createdAt: z.string().datetime(),
	updatedAt: z.string().datetime(),
});

export const CreateHostSchema = HostSchema.omit({
	id: true,
	createdAt: true,
	updatedAt: true,
	lastSeenAt: true,
	status: true,
}).partial({
	os: true,
	arch: true,
	tags: true,
});

export const UpdateHostSchema = CreateHostSchema.partial();

export type Host = z.infer<typeof HostSchema>;
export type CreateHost = z.infer<typeof CreateHostSchema>;
export type UpdateHost = z.infer<typeof UpdateHostSchema>;
