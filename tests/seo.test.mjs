// Run after the production build with node --test tests/seo.test.mjs
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const dist = new URL("../dist/", import.meta.url);
const read = file => readFileSync(new URL(file, dist), "utf8");
const origin = "https://invoiceways.com";
const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
const titles = new Set();
const descriptions = new Set();

test("robots.txt advertises the production sitemap", () => {
	const robots = read("robots.txt");
	assert.ok(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
	assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/im);
	assert.equal(urls.length, new Set(urls).size);
	for (const path of ["/", "/features", "/pricing", "/blog"]) {
		assert.ok(urls.includes(origin + path), "Missing " + path);
	}
});

for (const url of urls) {
	test(url, () => {
		const { origin: host, pathname } = new URL(url);
		assert.equal(host, origin);
		const html = read(pathname === "/" ? "index.html" : pathname.slice(1) + ".html");
		assert.match(html, /<main\b/);
		assert.equal(html.match(/<h1\b/g)?.length, 1);
		assert.doesNotMatch(html, /\bnoindex\b/i);
		assert.ok(html.includes(`rel="canonical" href="${url}"`));
		assert.ok(html.includes(`property="og:url" content="${url}"`));

		const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
		const description = html.match(/name="description" content="([^"]+)"/)?.[1];
		assert.ok(title && !titles.has(title), "Missing or duplicate title");
		assert.ok(description && !descriptions.has(description), "Missing or duplicate description");
		titles.add(title);
		descriptions.add(description);

		for (const key of ["og:image", "twitter:image"]) {
			const image = html.split(`"${key}" content="`)[1]?.split('"')[0];
			assert.ok(image?.startsWith(origin + "/"));
			assert.ok(existsSync(new URL(image.slice(origin.length + 1), dist)), image);
		}
		const schemas = [...html.matchAll(/<script type="application\/ld\+json">([^]*?)<\/script>/g)]
			.flatMap(match => JSON.parse(match[1])["@graph"]);
		if (pathname === "/") assert.ok(schemas.some(item => item["@type"] === "SoftwareApplication"));
		if (pathname.startsWith("/blog/")) assert.ok(schemas.some(item => item["@type"] === "BlogPosting"));
	});
}
