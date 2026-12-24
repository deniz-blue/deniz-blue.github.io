import { createLights } from "~/scripts/christmas/lights";
import { createSnowLedge } from "~/scripts/christmas/snowLedge";

const DEPTH_PER_HEIGHT = 0.25;
const cardDepth = (width: number) => (width < 500 ? 10 : 13);
const decorationDepth = (host: HTMLElement) => () => Math.min(10, host.offsetHeight * DEPTH_PER_HEIGHT);

const addLedge = (host: HTMLElement, depthFor: (width: number) => number) => {
	const ledge = document.createElement("div");
	ledge.className = "christmas-ledge";
	host.append(ledge);
	createSnowLedge(ledge, depthFor);
	return ledge;
};

export const trimCard = () => {
	const card = document.querySelector<HTMLElement>("[data-christmas-trim]");
	if (!card) return;
	const ledge = addLedge(card, cardDepth);
	ledge.classList.add("christmas-card-ledge");
	createLights(ledge);
};

export const snowOnDecorations = () =>
	document.querySelectorAll<HTMLElement>("[data-christmas-snow]").forEach((host) => addLedge(host, decorationDepth(host)));
