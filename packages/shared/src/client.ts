import type { ApiError, ApiResponse } from "./types.js";

export class CortexClient {
	constructor(private baseUrl: string) {}

	private async request<T>(path: string, init?: RequestInit): Promise<ApiResponse<T>> {
		const res = await fetch(`${this.baseUrl}${path}`, {
			...init,
			headers: {
				"Content-Type": "application/json",
				...init?.headers,
			},
		});

		if (!res.ok) {
			const error: ApiError = await res.json();
			throw new Error(error.message ?? `Request failed: ${res.status}`);
		}

		return res.json();
	}

	async get<T>(path: string): Promise<ApiResponse<T>> {
		return this.request<T>(path);
	}

	async post<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
		return this.request<T>(path, {
			method: "POST",
			body: JSON.stringify(body),
		});
	}

	async put<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
		return this.request<T>(path, {
			method: "PUT",
			body: JSON.stringify(body),
		});
	}

	async delete<T>(path: string): Promise<ApiResponse<T>> {
		return this.request<T>(path, { method: "DELETE" });
	}
}
