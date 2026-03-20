import type { Service } from "@cortex/shared";

const statusColors: Record<string, string> = {
	up: "bg-emerald-500",
	down: "bg-red-500",
	unknown: "bg-zinc-500",
};

export function ServiceCard({ service }: { service: Service }) {
	return (
		<div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4 transition-colors hover:border-zinc-700">
			<div className="flex items-center justify-between">
				<h3 className="font-medium text-zinc-100">{service.name}</h3>
				<span
					className={`inline-block h-2.5 w-2.5 rounded-full ${statusColors[service.status] ?? statusColors.unknown}`}
					title={service.status}
				/>
			</div>
			<p className="mt-1 text-sm text-zinc-400 truncate">{service.url}</p>
			{service.tags.length > 0 && (
				<div className="mt-3 flex flex-wrap gap-1">
					{service.tags.map((tag) => (
						<span
							key={tag}
							className="rounded-full bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400"
						>
							{tag}
						</span>
					))}
				</div>
			)}
		</div>
	);
}
