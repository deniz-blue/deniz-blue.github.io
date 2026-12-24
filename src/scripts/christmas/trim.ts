import { createLights } from "~/scripts/christmas/lights";
import { createSnowLedge } from "~/scripts/christmas/snowLedge";

export const trimCard = () => {
	const host = document.querySelector<HTMLElement>("[data-christmas-trim]");
	if (!host) return;
	const ledge = document.createElement("div");
	ledge.className = "christmas-ledge";
	host.append(ledge);
	createSnowLedge(ledge);
	createLights(ledge);
};
