import { boolean, integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const services = pgTable("services", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: varchar("name", { length: 255 }).notNull(),
	url: text("url").notNull(),
	status: varchar("status", { length: 20 }).notNull().default("unknown"),
	hostId: uuid("host_id").references(() => hosts.id),
	port: integer("port"),
	protocol: varchar("protocol", { length: 20 }).default("http"),
	tags: text("tags")
		.array()
		.default([]),
	lastCheckedAt: timestamp("last_checked_at", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});

export const hosts = pgTable("hosts", {
	id: uuid("id").primaryKey().defaultRandom(),
	name: varchar("name", { length: 255 }).notNull(),
	hostname: varchar("hostname", { length: 255 }).notNull(),
	ipAddress: varchar("ip_address", { length: 45 }).notNull(),
	status: varchar("status", { length: 20 }).notNull().default("unknown"),
	os: varchar("os", { length: 100 }),
	arch: varchar("arch", { length: 50 }),
	tags: text("tags")
		.array()
		.default([]),
	lastSeenAt: timestamp("last_seen_at", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.notNull()
		.defaultNow()
		.$onUpdate(() => new Date()),
});

export const alerts = pgTable("alerts", {
	id: uuid("id").primaryKey().defaultRandom(),
	serviceId: uuid("service_id").references(() => services.id),
	hostId: uuid("host_id").references(() => hosts.id),
	severity: varchar("severity", { length: 20 }).notNull(),
	title: varchar("title", { length: 255 }).notNull(),
	message: text("message").notNull(),
	acknowledged: boolean("acknowledged").notNull().default(false),
	acknowledgedAt: timestamp("acknowledged_at", { withTimezone: true }),
	resolvedAt: timestamp("resolved_at", { withTimezone: true }),
	createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const healthChecks = pgTable("health_checks", {
	id: uuid("id").primaryKey().defaultRandom(),
	serviceId: uuid("service_id")
		.notNull()
		.references(() => services.id),
	status: varchar("status", { length: 20 }).notNull(),
	responseTimeMs: integer("response_time_ms"),
	statusCode: integer("status_code"),
	errorMessage: text("error_message"),
	checkedAt: timestamp("checked_at", { withTimezone: true }).notNull().defaultNow(),
});
