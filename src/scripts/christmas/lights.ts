import { keepOneTabStop } from "~/scripts/christmas/oneTabStop";
import { createTwinkle } from "~/scripts/christmas/twinkle";
import { wireShape } from "~/scripts/christmas/wireShape";
import { watchOnScreen } from "~/scripts/onScreen";

const COLOURS = [
	{ name: "amber", value: "#e6b366" },
	{ name: "rose", value: "#d9718f" },
	{ name: "violet", value: "#a46bff" },
	{ name: "teal", value: "#56b8a8" },
	{ name: "blue", value: "#6f8fe0" },
];
const SVG = "http://www.w3.org/2000/svg";

const createBulbMaker = () => {
	const chosen = new Map<number, number>();
	const colourOf = (index: number) => chosen.get(index) ?? index % COLOURS.length;
	const paint = (bulb: HTMLButtonElement, index: number) => {
		const colour = COLOURS[colourOf(index)]!;
		bulb.style.setProperty("--bulb", colour.value);
		bulb.setAttribute("aria-label", `Fairy light ${index + 1}, ${colour.name}. Change colour`);
	};
	return ({ x, y }: { x: number; y: number }, index: number) => {
		const bulb = document.createElement("button");
		bulb.type = "button";
		bulb.className = "christmas-bulb";
		bulb.tabIndex = index === 0 ? 0 : -1;
		bulb.style.cssText = `left:${x}px;top:${y}px`;
		bulb.addEventListener("click", () => {
			chosen.set(index, (colourOf(index) + 1) % COLOURS.length);
			paint(bulb, index);
		});
		paint(bulb, index);
		return bulb;
	};
};

export const createLights = (ledge: HTMLElement) => {
	const svg = document.createElementNS(SVG, "svg");
	const wire = document.createElementNS(SVG, "path");
	const string = document.createElement("div");
	const createBulb = createBulbMaker();
	svg.setAttribute("class", "christmas-wire");
	svg.setAttribute("aria-hidden", "true");
	svg.append(wire);
	string.setAttribute("role", "toolbar");
	string.setAttribute("aria-label", "Christmas lights");
	keepOneTabStop(string);
	ledge.append(svg, string);

	const twinkle = createTwinkle(string);
	let onScreen = true;
	const update = () => twinkle(onScreen && !document.hidden);
	watchOnScreen(ledge, (visible) => {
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
		string.replaceChildren(...shape.bulbs.map(createBulb));
	}).observe(ledge);
};
