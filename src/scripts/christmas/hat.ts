import hatData from "~/assets/avatar/santaHat.json";
import { attachToAvatar } from "~/scripts/avatar/attachments";
import { faceTextureClass } from "~/scripts/avatar/css";
import type { Dangle, DangleFeel } from "~/scripts/avatar/dangles";
import { RESTING } from "~/scripts/avatar/spring";
import type { AccessoryData, AvatarFace, AvatarNode } from "~/scripts/avatar/types";

const hat = hatData as AccessoryData;

const TIP_FEEL: DangleFeel = { stiffness: 0.22, damping: 0.24, leanPerTurn: 1.3, pitchPerNod: 0.5, pitchLimit: 7, petSwing: 9 };
const POMPOM_FEEL: DangleFeel = { stiffness: 0.14, damping: 0.14, leanPerTurn: 2, pitchPerNod: 0.7, pitchLimit: 9, petSwing: 16 };

const dangle = (bone: string, feel: DangleFeel): Dangle => ({ bone, feel, pitch: RESTING, lean: RESTING });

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
		attachToAvatar({ element, dangles: [dangle("HatTip", TIP_FEEL), dangle("HatPompom", POMPOM_FEEL)] });
	}
};
