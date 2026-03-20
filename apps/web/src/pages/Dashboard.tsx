import { useEffect, useState } from "react";
import type { Service } from "@cortex/shared";
import { ServiceCard } from "../components/ServiceCard.js";

const API_URL = import.meta.env.VITE_API_URL ?? "";

export function Dashboard() {
	const [services, setServices] = useState<Service[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetch(`${API_URL}/api/services`)
			.then((res) => res.json())
			.then((json) => setServices(json.data ?? []))
			.catch(() => setServices([]))
			.finally(() => setLoading(false));
	}, []);

	return (
		<div>
			<h2 className="mb-6 text-2xl font-bold text-zinc-100">Dashboard</h2>
			{loading ? (
				<p className="text-zinc-500">Loading...</p>
			) : services.length === 0 ? (
				<p className="text-zinc-500">No services registered yet.</p>
			) : (
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
					{services.map((s) => (
						<ServiceCard key={s.id} service={s} />
					))}
				</div>
			)}
		</div>
	);
}
