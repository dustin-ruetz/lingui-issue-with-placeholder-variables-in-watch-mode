import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App.tsx";

const htmlRootID = "#root";
const htmlRootElement = document.querySelector(htmlRootID);

if (!htmlRootElement) {
	throw new Error(
		`Cannot find HTML element with ${htmlRootID} ID in the DOM; check the public/index.html file.`,
	);
}

const root = createRoot(htmlRootElement);
root.render(
	<StrictMode>
		<App />
	</StrictMode>,
);
