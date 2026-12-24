import hatData from "~/assets/avatar/santaHat.json";
import { attachToAvatar } from "~/scripts/avatar/attachments";
import { faceTextureClass } from "~/scripts/avatar/css";
import type { Dangle, DangleFeel } from "~/scripts/avatar/dangles";
import { RESTING } from "~/scripts/avatar/spring";
import type { AccessoryData, AvatarFace, AvatarNode } from "~/scripts/avatar/types";

const hat = hatData as AccessoryData;

const feel = (stiffness: number, damping: number, leanPerTurn: number, petSwing: number): DangleFeel => ({
	stiffness,
	damping,
	leanPerTurn,
	petSwing,
	pitchPerNod: 0.3,
	pitchLimit: 4,
});

const HANGING: [string, DangleFeel][] = [
	["HatSeg2", feel(0.3, 0.35, 0.15, 1)],
	["HatSeg3", feel(0.26, 0.3, 0.3, 1.5)],
	["HatSeg4", feel(0.22, 0.26, 0.55, 3)],
	["HatTip", feel(0.18, 0.2, 0.8, 6)],
	["HatPompom", feel(0.13, 0.14, 1.2, 12)],
];

const dangle = ([bone, feel]: [string, DangleFeel]): Dangle => ({ bone, feel, pitch: RESTING, lean: RESTING });

const textureClass = (face: AvatarFace) => `santa-hat-${faceTextureClass(face)}`;

export const hatTextureCss = () =>
	Object.entries(hat.shadedTextureUrls)
		.map(([name, url]) => `.santa-hat-${name}{background-image:url("${url}")}`)
		.join("");

type Blanks = { node: HTMLElement; face: HTMLElement };

const buildFace = (face: AvatarFace, blank: HTMLElement) => {
	const element = blank.cloneNode(false) as HTMLElement;
	element.className = `face ${textureClass(face)}`;
	element.style.cssText = `width:${face.width}px;height:${face.height}px;background-position:${-face.offsetU}px ${-face.offsetV}px;transform:matrix3d(${face.matrix})`;
	return element;
};

const buildNode = (node: AvatarNode, blanks: Blanks): HTMLElement => {
	const element = blanks.node.cloneNode(false) as HTMLElement;
	element.dataset.part = node.name;
	element.style.cssText = `transform:${node.transform}`;
	element.append(...node.faces.map((face) => buildFace(face, blanks.face)), ...node.children.map((child) => buildNode(child, blanks)));
	return element;
};

export const putOnHat = () => {
	const layer = document.querySelector<HTMLElement>("[data-avatar] [data-layer='head']");
	const head = layer?.querySelector<HTMLElement>("[data-part='Head']");
	const node = layer?.querySelector<HTMLElement>(".node");
	const face = layer?.querySelector<HTMLElement>(".face");
	if (!head || !node || !face) return;
	for (const root of hat.nodes) {
		const element = buildNode(root, { node, face });
		head.append(element);
		attachToAvatar({ element, dangles: HANGING.map(dangle) });
	}
};
