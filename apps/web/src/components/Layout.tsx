import { NavLink, Outlet } from "react-router-dom";

const navItems = [
	{ to: "/", label: "Dashboard" },
	{ to: "/services", label: "Services" },
	{ to: "/hosts", label: "Hosts" },
];

export function Layout() {
	return (
		<div className="flex h-screen">
			<aside className="w-60 border-r border-zinc-800 bg-zinc-900 p-4">
				<h1 className="mb-8 text-xl font-bold tracking-tight text-zinc-100">
					Cortex
				</h1>
				<nav className="flex flex-col gap-1">
					{navItems.map((item) => (
						<NavLink
							key={item.to}
							to={item.to}
							className={({ isActive }) =>
								`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
									isActive
										? "bg-zinc-800 text-zinc-100"
										: "text-zinc-400 hover:bg-zinc-800/50 hover:text-zinc-200"
								}`
							}
						>
							{item.label}
						</NavLink>
					))}
				</nav>
			</aside>
			<main className="flex-1 overflow-y-auto bg-zinc-950 p-6">
				<Outlet />
			</main>
		</div>
	);
}
