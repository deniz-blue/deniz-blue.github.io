import { PIXELS_PER_UNIT } from "~/scripts/avatar/css";
import { STRAIGHT_AHEAD, anglesToward, type Angles } from "~/scripts/avatar/gaze";
import type { HeartArea } from "~/scripts/avatar/hearts";
import type { Point } from "~/scripts/avatar/math";

const REST_DELAY_MS = 3000;

const eyeOffsetFromHead = (head: HTMLElement): Point => {
	const anchor = head.getBoundingClientRect();
	const eyes = head.querySelector("[data-part='Eyes']")?.getBoundingClientRect();
	return eyes ? { x: eyes.left - anchor.left, y: eyes.top - anchor.top } : { x: 0, y: 0 };
};

const heartArea = (avatar: HTMLElement): HeartArea => {
	const box = avatar.getBoundingClientRect();
	const faces = [...avatar.querySelectorAll("[data-layer='head'] .face")].map((face) => face.getBoundingClientRect());
	const left = Math.min(...faces.map((face) => face.left));
	const right = Math.max(...faces.map((face) => face.right));
	const top = Math.min(...faces.map((face) => face.top));
	return {
		centerX: ((left + right) / 2 - box.left) / PIXELS_PER_UNIT,
		top: (top - box.top) / PIXELS_PER_UNIT,
		bottom: box.height / PIXELS_PER_UNIT,
	};
};

export const listenForPets = (avatar: HTMLElement, pet: (area: HeartArea) => void) => {
	avatar.addEventListener("pointerdown", (event) => {
		event.preventDefault();
		pet(heartArea(avatar));
	});
	avatar.addEventListener("contextmenu", (event) => event.preventDefault());
};

export const followPointer = (avatar: HTMLElement, look: (toward: Angles) => void) => {
	const head = avatar.querySelector<HTMLElement>("[data-layer='head']")!;
	const offset = eyeOffsetFromHead(head);
	let restTimer: ReturnType<typeof setTimeout> | undefined;
	const lookAtPointer = (event: PointerEvent) => {
		clearTimeout(restTimer);
		const anchor = head.getBoundingClientRect();
		look(anglesToward({ x: anchor.left + offset.x, y: anchor.top + offset.y }, { x: event.clientX, y: event.clientY }));
	};
	addEventListener("pointermove", lookAtPointer);
	addEventListener("pointerdown", lookAtPointer);
	document.documentElement.addEventListener("pointerleave", () => {
		restTimer = setTimeout(() => look(STRAIGHT_AHEAD), REST_DELAY_MS);
	});
};
