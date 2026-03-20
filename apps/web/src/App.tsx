import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout.js";
import { Dashboard } from "./pages/Dashboard.js";
import { Hosts } from "./pages/Hosts.js";
import { Services } from "./pages/Services.js";

export function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<Layout />}>
					<Route path="/" element={<Dashboard />} />
					<Route path="/services" element={<Services />} />
					<Route path="/hosts" element={<Hosts />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
