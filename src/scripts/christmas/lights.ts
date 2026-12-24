import { createTwinkle } from "~/scripts/christmas/twinkle";
import { wireShape } from "~/scripts/christmas/wireShape";
import { watchOnScreen } from "~/scripts/onScreen";

const COLOURS = ["#e6b366", "#d9718f", "#a46bff", "#56b8a8", "#6f8fe0"];
const SVG = "http://www.w3.org/2000/svg";

const createBulb = ({ x, y }: { x: number; y: number }, index: number) => {
	const bulb = document.createElement("span");
	bulb.className = "christmas-bulb";
	bulb.style.cssText = `left:${x}px;top:${y}px;--bulb:${COLOURS[index % COLOURS.length]}`;
	return bulb;
};

export const createLights = (ledge: HTMLElement) => {
	const strand = document.createElement("div");
	const svg = document.createElementNS(SVG, "svg");
	const wire = document.createElementNS(SVG, "path");
	const bulbs = document.createElement("div");
	strand.className = "christmas-lights";
	strand.ariaHidden = "true";
	svg.setAttribute("class", "christmas-wire");
	svg.append(wire);
	strand.append(svg, bulbs);
	ledge.append(strand);

	const twinkle = createTwinkle(bulbs);
	let onScreen = true;
	const update = () => twinkle(onScreen && !document.hidden);
	watchOnScreen(strand, (visible) => {
		onScreen = visible;
		update();
	});
	document.addEventListener("visibilitychange", update);

	let width = 0;
	new ResizeObserver(([entry]) => {
		const next = Math.round(entry!.contentRect.width);
		if (next === 0 || next === width) return;
		width = next;
		const shape = wireShape(width);
		svg.setAttribute("width", String(width));
		svg.setAttribute("height", String(shape.height));
		wire.setAttribute("d", shape.path);
		bulbs.replaceChildren(...shape.bulbs.map(createBulb));
	}).observe(strand);
};
