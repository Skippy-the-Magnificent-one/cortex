import { useEffect, useState } from "react";
import type { Host } from "@cortex/shared";

const API_URL = import.meta.env.VITE_API_URL ?? "";

export function Hosts() {
	const [hosts, setHosts] = useState<Host[]>([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetch(`${API_URL}/api/hosts`)
			.then((res) => res.json())
			.then((json) => setHosts(json.data ?? []))
			.catch(() => setHosts([]))
			.finally(() => setLoading(false));
	}, []);

	return (
		<div>
			<div className="mb-6 flex items-center justify-between">
				<h2 className="text-2xl font-bold text-zinc-100">Hosts</h2>
				<span className="text-sm text-zinc-500">{hosts.length} total</span>
			</div>
			{loading ? (
				<p className="text-zinc-500">Loading...</p>
			) : hosts.length === 0 ? (
				<p className="text-zinc-500">No hosts registered yet.</p>
			) : (
				<div className="overflow-hidden rounded-lg border border-zinc-800">
					<table className="w-full text-left text-sm">
						<thead className="border-b border-zinc-800 bg-zinc-900">
							<tr>
								<th className="px-4 py-3 font-medium text-zinc-400">Name</th>
								<th className="px-4 py-3 font-medium text-zinc-400">Hostname</th>
								<th className="px-4 py-3 font-medium text-zinc-400">IP Address</th>
								<th className="px-4 py-3 font-medium text-zinc-400">Status</th>
								<th className="px-4 py-3 font-medium text-zinc-400">OS</th>
							</tr>
						</thead>
						<tbody className="divide-y divide-zinc-800">
							{hosts.map((h) => (
								<tr key={h.id} className="hover:bg-zinc-900/50">
									<td className="px-4 py-3 text-zinc-100">{h.name}</td>
									<td className="px-4 py-3 text-zinc-400">{h.hostname}</td>
									<td className="px-4 py-3 font-mono text-zinc-400">{h.ipAddress}</td>
									<td className="px-4 py-3">
										<span
											className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
												h.status === "up"
													? "bg-emerald-500/10 text-emerald-400"
													: h.status === "down"
														? "bg-red-500/10 text-red-400"
														: "bg-zinc-500/10 text-zinc-400"
											}`}
										>
											{h.status}
										</span>
									</td>
									<td className="px-4 py-3 text-zinc-400">{h.os ?? "--"}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}
