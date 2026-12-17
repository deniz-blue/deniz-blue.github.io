import { getServerByName } from "partyserver";
import { findRedirect } from "./redirects";
import { answerWebfinger } from "./webfinger";

export { Cursors } from "./cursors";

const ROOM_NAME = "main";

export default {
	async fetch(request, env) {
		const url = new URL(request.url);

		if (url.pathname === "/api/ws") {
			if (request.headers.get("Upgrade") !== "websocket") {
				return new Response("Expected a WebSocket upgrade", { status: 426 });
			}
			const room = await getServerByName(env.Cursors, ROOM_NAME);
			return room.fetch(request);
		}

		if (url.pathname === "/.well-known/webfinger") return answerWebfinger(url);

		const redirect = findRedirect(url);
		if (redirect) return Response.redirect(redirect.href, 301);

		return new Response("Not found", { status: 404 });
	},
} satisfies ExportedHandler<Cloudflare.Env>;
