import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
	site: "https://deniz.blue",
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
