import { cssDegrees, cssPixels, poseVariable } from "~/scripts/avatar/css";
import type { Vector3 } from "~/scripts/avatar/types";
import { AVATAR_ANIMATIONS } from "~/assets/avatar/avatarAnimations";
import { RESTING_EARS } from "~/scripts/avatar/ears";
import { sampleAnimation } from "~/scripts/avatar/keyframes";
import { addVectors, lerp, type Point } from "~/scripts/avatar/math";
import type { SimulationState } from "~/scripts/avatar/simulation";
import type { Spring } from "~/scripts/avatar/spring";

const { lookHorizontal, lookVertical, blink } = AVATAR_ANIMATIONS;
const HEAD_BONE = "Head";

export const ANIMATED_BONES = [
	HEAD_BONE,
	...new Set(Object.values(AVATAR_ANIMATIONS).flatMap((tracks) => Object.keys(tracks.bones))),
	...RESTING_EARS.map((ear) => ear.bone),
];

const blinkSecondsAt = (previous: SimulationState, current: SimulationState, delta: number) =>
	current.blinkSeconds === undefined ? blink.length : lerp(previous.blinkSeconds ?? 0, current.blinkSeconds, delta);

const boneOffsets = (eye: Point, blinkSeconds: number) =>
	[
		...sampleAnimation(lookHorizontal, ((eye.x + 1) / 2) * lookHorizontal.length),
		...sampleAnimation(lookVertical, ((1 - eye.y) / 2) * lookVertical.length),
		...sampleAnimation(blink, blinkSeconds),
	].reduce(
		(offsets, [bone, offset]) => new Map(offsets).set(bone, addVectors(offsets.get(bone) ?? [0, 0, 0], offset)),
		new Map<string, Vector3>(),
	);

const translate = ([x, y, z]: Vector3) => `translate3d(${cssPixels(-x)},${cssPixels(-y)},${cssPixels(-z)})`;

type SprungBone = { bone: string; pitch: Spring; lean: Spring };

const springRotations = (previous: SprungBone[], current: SprungBone[], delta: number) =>
	current.map((sprung, index): [string, string] => {
		const before = previous[index] ?? sprung;
		const lean = lerp(before.lean.position, sprung.lean.position, delta);
		const pitch = lerp(before.pitch.position, sprung.pitch.position, delta);
		return [poseVariable(sprung.bone), `rotateZ(${cssDegrees(lean)}) rotateX(${cssDegrees(pitch)})`];
	});

export const poseValues = (previous: SimulationState, current: SimulationState, delta: number): [string, string][] => {
	const head = { yaw: lerp(previous.head.yaw, current.head.yaw, delta), pitch: lerp(previous.head.pitch, current.head.pitch, delta) };
	const eye = { x: lerp(previous.eye.x, current.eye.x, delta), y: lerp(previous.eye.y, current.eye.y, delta) };
	const offsets = [...boneOffsets(eye, blinkSecondsAt(previous, current, delta))];
	return [
		[poseVariable(HEAD_BONE), `rotateY(${cssDegrees(head.yaw)}) rotateX(${cssDegrees(head.pitch)})`],
		...offsets.map(([bone, offset]): [string, string] => [poseVariable(bone), translate(offset)]),
		...springRotations(previous.ears, current.ears, delta),
		...springRotations(previous.dangles, current.dangles, delta),
	];
};
