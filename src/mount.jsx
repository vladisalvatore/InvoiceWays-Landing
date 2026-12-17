import { createElement } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

export default function mount(Page) {
	if (!import.meta.env.SSR) {
		const root = document.getElementById("root");
		if (root.hasChildNodes()) hydrateRoot(root, createElement(Page));
		else createRoot(root).render(createElement(Page));
	}
}
