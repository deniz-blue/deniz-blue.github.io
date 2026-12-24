import { listenForBrushes } from "~/scripts/christmas/brushInput";
import { createFlakeDropper } from "~/scripts/christmas/flakes";
import { createPile, isFull, knockOff, settle } from "~/scripts/christmas/pile";
import { PILE_OVERHANG, pileOutline } from "~/scripts/christmas/pileOutline";
import { prefersReducedMotion } from "~/scripts/motion";
import { watchOnScreen } from "~/scripts/onScreen";

const COLUMN = 5;
const SETTLE_MS = 500;
const BRUSH_RADIUS = 24;
const REACH_ABOVE = 8;
const REACH_BELOW = 6;
const STILL_SHARE = 0.85;
const SVG = "http://www.w3.org/2000/svg";

const depthFor = (width: number) => (width < 500 ? 7 : 10);

const createDrawing = (parent: HTMLElement) => {
	const svg = document.createElementNS(SVG, "svg");
	const path = document.createElementNS(SVG, "path");
	svg.setAttribute("class", "christmas-snow");
	svg.setAttribute("aria-hidden", "true");
	svg.append(path);
	parent.append(svg);
	return (heights: number[], width: number) => {
		const base = depthFor(width) + 2;
		svg.setAttribute("width", String(width));
		svg.setAttribute("height", String(base + PILE_OVERHANG));
		path.setAttribute("d", pileOutline(heights, width, base));
	};
};

export const createSnowLedge = (ledge: HTMLElement) => {
	const still = prefersReducedMotion();
	const draw = createDrawing(ledge);
	const drop = createFlakeDropper(ledge);

	let width = 0;
	let pile = createPile(0, 0);
	let onScreen = true;
	let timer: ReturnType<typeof setInterval> | undefined;

	const rest = () => {
		clearInterval(timer);
		timer = undefined;
	};
	const pileUp = () => {
		if (still || timer !== undefined || !onScreen || document.hidden || isFull(pile)) return;
		timer = setInterval(() => {
			pile = settle(pile, Math.random);
			draw(pile.heights, width);
			if (isFull(pile)) rest();
		}, SETTLE_MS);
	};
	const scatter = (column: number, amount: number, step: number) =>
		drop(column * step, -amount * Math.random(), 2 + Math.random() * Math.min(4, amount / 2));

	const brush = (clientX: number, clientY: number) => {
		if (!onScreen) return;
		const box = ledge.getBoundingClientRect();
		const x = clientX - box.left;
		const above = box.top - clientY;
		if (x < -BRUSH_RADIUS || x > box.width + BRUSH_RADIUS || above > depthFor(width) + REACH_ABOVE || above < -REACH_BELOW) return;
		const step = width / Math.max(1, pile.heights.length - 1);
		const { pile: left, removed } = knockOff(pile, x / step, BRUSH_RADIUS / step);
		if (removed.length === 0) return;
		pile = left;
		draw(pile.heights, width);
		if (!still) removed.forEach(({ column, amount }) => scatter(column, amount, step));
		pileUp();
	};

	new ResizeObserver(([entry]) => {
		const next = Math.round(entry!.contentRect.width);
		if (next === 0 || next === width) return;
		width = next;
		pile = createPile(Math.round(width / COLUMN) + 1, depthFor(width), still ? STILL_SHARE : undefined);
		draw(pile.heights, width);
		rest();
		pileUp();
	}).observe(ledge);
	watchOnScreen(ledge, (visible) => {
		onScreen = visible;
		if (visible) pileUp();
		else rest();
	});
	document.addEventListener("visibilitychange", () => (document.hidden ? rest() : pileUp()));
	listenForBrushes(brush);
};
