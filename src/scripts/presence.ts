import PartySocket from "partysocket/ws";
import type { ClientMessage, ServerMessage } from "../../worker/protocol";

const protocol = location.protocol === "https:" ? "wss" : "ws";
const socket = new PartySocket(`${protocol}://${location.host}/api/ws`);

export const sendPresence = (message: ClientMessage) => {
	if (socket.readyState === socket.OPEN) socket.send(JSON.stringify(message));
};

export const onPresenceMessage = (listener: (message: ServerMessage) => void) =>
	socket.addEventListener("message", (event) => listener(JSON.parse(event.data) as ServerMessage));

export const onPresenceClose = (listener: () => void) => socket.addEventListener("close", listener);
