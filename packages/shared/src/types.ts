export type {
	Service,
	CreateService,
	UpdateService,
	ServiceStatus,
} from "./schemas/service.js";

export type { Host, CreateHost, UpdateHost, HostStatus } from "./schemas/host.js";

export type { Alert, AlertSeverity } from "./schemas/alert.js";

export type { HealthCheck } from "./schemas/healthcheck.js";

export interface ApiResponse<T> {
	data: T;
	meta?: {
		total?: number;
		page?: number;
		limit?: number;
	};
}

export interface ApiError {
	error: string;
	message: string;
	statusCode: number;
}
