import { createServer, defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const routes = [
	"index", "features", "pricing", "about", "blog",
	"blog/mobile-invoicing-benefits", "blog/mobile-estimates-vs-word-docs",
	"privacy", "terms", "account-deletion",
];

// Render the same component that the browser hydrates. Vite loads JSX and
// CSS modules during the build, so Netlify only needs to serve static files.
function prerender() {
	let renderer;
	return {
		name: "invoiceways-prerender",
		apply: "build",
		async buildStart() {
			renderer = await createServer({
				configFile: false,
				esbuild: { jsx: "automatic" },
				plugins: [react()],
				server: { middlewareMode: true, hmr: false, watch: null },
				optimizeDeps: { noDiscovery: true },
				appType: "custom",
			});
			const urls = routes.map(route =>
				`  <url><loc>https://invoiceways.com/${route === "index" ? "" : route}</loc></url>`
			);
			this.emitFile({
				type: "asset", fileName: "sitemap.xml",
				source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>\n`,
			});
		},
		transformIndexHtml: {
			order: "pre",
			async handler(html) {
				const [, entry] = html.match(/<script type="module" src="([^"]+)"/);
				const { default: Page } = await renderer.ssrLoadModule(entry);
				const body = renderToString(createElement(Page));
				return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
			},
		},
		async closeBundle() {
			await renderer?.close();
		},
	};
}

export default defineConfig({
	appType: "mpa",
	plugins: [react(), prerender()],
	build: { rollupOptions: { input: routes.map(route => route + ".html") } },
});
