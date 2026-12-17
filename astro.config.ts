import { defineConfig, fontProviders } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";
import { externalLinkAttributes } from "./src/scripts/links";

export default defineConfig({
	site: "https://deniz.blue",
	markdown: {
		processor: satteri({
			hastPlugins: [
				{
					name: "external-links",
					element: {
						filter: ["a"],
						visit(node, context) {
							const href = node.properties?.href;
							const attributes = externalLinkAttributes(typeof href === "string" ? href : undefined);
							for (const [key, value] of Object.entries(attributes)) context.setProperty(node, key, value);
						},
					},
				},
			],
		}),
		shikiConfig: {
			themes: { dark: "github-dark" },
			defaultColor: false,
			transformers: [
				{
					name: "comment-contrast",
					// Astro's shikiConfig has no colorReplacements, so it is set on Shiki's options here.
					preprocess(_code, options) {
						options.colorReplacements = { "#6a737d": "#7d8590" };
					},
				},
			],
		},
	},
	vite: {
		server: {
			proxy: {
				"/api/ws": { target: "ws://localhost:8787", ws: true },
			},
		},
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Lexend",
			cssVariable: "--font-lexend",
			weights: ["100 900"],
			styles: ["normal"],
			fallbacks: ["system-ui", "sans-serif"],
		},
	],
});
