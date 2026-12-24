import type { Dangle } from "~/scripts/avatar/dangles";

export type AvatarAttachment = { element: HTMLElement; dangles: Dangle[] };
type Listener = (attachment: AvatarAttachment) => void;

const attachments: AvatarAttachment[] = [];
const listeners: Listener[] = [];

export const attachToAvatar = (attachment: AvatarAttachment) => {
	attachments.push(attachment);
	listeners.forEach((listen) => listen(attachment));
};

export const onAvatarAttachment = (listen: Listener) => {
	listeners.push(listen);
	attachments.forEach(listen);
};
