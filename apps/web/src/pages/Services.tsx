import { useEffect, useState } from "react";
import type { Service } from "@cortex/shared";

const API_URL = import.meta.env.VITE_API_URL ?? "";

export function Services() {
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
			<div className="mb-6 flex items-center justify-between">
				<h2 className="text-2xl font-bold text-zinc-100">Services</h2>
				<span className="text-sm text-zinc-500">{services.length} total</span>
			</div>
			{loading ? (
				<p className="text-zinc-500">Loading...</p>
			) : services.length === 0 ? (
				<p className="text-zinc-500">No services registered yet.</p>
			) : (
				<div className="overflow-hidden rounded-lg border border-zinc-800">
					<table className="w-full text-left text-sm">
						<thead className="border-b border-zinc-800 bg-zinc-900">
							<tr>
								<th className="px-4 py-3 font-medium text-zinc-400">Name</th>
								<th className="px-4 py-3 font-medium text-zinc-400">URL</th>
								<th className="px-4 py-3 font-medium text-zinc-400">Status</th>
								<th className="px-4 py-3 font-medium text-zinc-400">Protocol</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-zinc-800">
							{services.map((s) => (
								<tr key={s.id} className="hover:bg-zinc-900/50">
									<td className="px-4 py-3 text-zinc-100">{s.name}</td>
									<td className="px-4 py-3 text-zinc-400">{s.url}</td>
									<td className="px-4 py-3">
										<span
											className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
												s.status === "up"
													? "bg-emerald-500/10 text-emerald-400"
													: s.status === "down"
														? "bg-red-500/10 text-red-400"
														: "bg-zinc-500/10 text-zinc-400"
											}`}
										>
											{s.status}
										</span>
									</td>
									<td className="px-4 py-3 text-zinc-400">{s.protocol}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}
