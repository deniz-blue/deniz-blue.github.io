import { prefersReducedMotion } from "~/scripts/motion";

const STEP_MS = 200;
const DIMMEST = 0.45;
const LEVELS = 20;

const brightness = (index: number, milliseconds: number) => {
	const period = 6000 + ((index * 7) % 11) * 550;
	const phase = ((index * 13) % 17) / 17;
	const wave = (Math.cos(2 * Math.PI * (milliseconds / period + phase)) + 1) / 2;
	const eased = Math.min(1, wave * 1.4);
	return Math.round((DIMMEST + (1 - DIMMEST) * eased) * LEVELS) / LEVELS;
};

export const createTwinkle = (string: HTMLElement) => {
	const written = new WeakMap<HTMLElement, number>();
	let timer: ReturnType<typeof setInterval> | undefined;

	const glow = () => {
		const now = performance.now();
		string.querySelectorAll<HTMLElement>(".christmas-bulb").forEach((bulb, index) => {
			const level = brightness(index, now);
			if (written.get(bulb) === level) return;
			bulb.style.setProperty("--glow", String(level));
			written.set(bulb, level);
		});
	};

	return (running: boolean) => {
		clearInterval(timer);
		timer = running && !prefersReducedMotion() ? setInterval(glow, STEP_MS) : undefined;
	};
};
