import type { HeadMotion } from "~/scripts/avatar/ears";
import { clamp } from "~/scripts/avatar/math";
import { stepSpring, type Spring } from "~/scripts/avatar/spring";

export type DangleFeel = {
	stiffness: number;
	damping: number;
	leanPerTurn: number;
	pitchPerNod: number;
	pitchLimit: number;
	petSwing: number;
};
export type Dangle = { bone: string; pitch: Spring; lean: Spring; feel: DangleFeel };

const PET_SWING_SPEED = 1.3;

export const stepDangles = (dangles: Dangle[], motion: HeadMotion, petTick: number | undefined): Dangle[] =>
	dangles.map((dangle) => {
		const { stiffness, damping, leanPerTurn, pitchPerNod, pitchLimit, petSwing } = dangle.feel;
		const swing = petTick === undefined ? 0 : Math.sin(petTick * PET_SWING_SPEED) * petSwing;
		const pitch = stepSpring(dangle.pitch, pitchPerNod * motion.nod, stiffness, damping);
		return {
			...dangle,
			pitch: { ...pitch, position: clamp(pitch.position, -pitchLimit, pitchLimit) },
			lean: stepSpring(dangle.lean, leanPerTurn * motion.turn + swing, stiffness, damping),
		};
	});
