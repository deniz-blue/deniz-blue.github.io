import { Server, type Connection, type WSMessage } from "partyserver";
import type { ClientMessage, ServerMessage } from "./protocol";

const MAX_CONNECTIONS = 64;
const MAX_MESSAGE_LENGTH = 100;
const MIN_MESSAGE_INTERVAL_MS = 25;
const MAX_COORDINATE = 1e5;
const HUE_MIN = 230;
const HUE_RANGE = 120;

type CursorState = { hue: number };

const isCoordinate = (value: unknown): value is number =>
	typeof value === "number" && Math.abs(value) <= MAX_COORDINATE;

const parseClientMessage = (message: string): ClientMessage | undefined => {
	try {
		const data: unknown = JSON.parse(message);
		if (typeof data !== "object" || data === null) return undefined;
		if ("type" in data && data.type === "leave") return { type: "leave" };
		if ("type" in data && data.type === "move" && "x" in data && "y" in data) {
			if (isCoordinate(data.x) && isCoordinate(data.y)) {
				return { type: "move", x: data.x, y: data.y };
			}
		}
	} catch {
		return undefined;
	}
	return undefined;
};

export class Cursors extends Server {
	static options = { hibernate: true };

	private lastMessageAt = new Map<string, number>();

	onConnect(connection: Connection<CursorState>) {
		if ([...this.getConnections()].length > MAX_CONNECTIONS) {
			connection.close(1013, "room full");
			return;
		}
		connection.setState({ hue: HUE_MIN + Math.random() * HUE_RANGE });
		this.broadcastVisitorCount();
	}

	onMessage(connection: Connection<CursorState>, raw: WSMessage) {
		if (typeof raw !== "string" || raw.length > MAX_MESSAGE_LENGTH) {
			connection.close(1009, "message too big");
			return;
		}

		const now = Date.now();
		const last = this.lastMessageAt.get(connection.id) ?? 0;
		if (now - last < MIN_MESSAGE_INTERVAL_MS) return;
		this.lastMessageAt.set(connection.id, now);

		const message = parseClientMessage(raw);
		if (!message || !connection.state) return;

		this.relay(
			message.type === "move"
				? { type: "move", id: connection.id, hue: connection.state.hue, x: message.x, y: message.y }
				: { type: "leave", id: connection.id },
			connection.id,
		);
	}

	onClose(connection: Connection) {
		this.lastMessageAt.delete(connection.id);
		this.relay({ type: "leave", id: connection.id }, connection.id);
		this.broadcastVisitorCount(connection.id);
	}

	private relay(message: ServerMessage, exceptId: string) {
		this.broadcast(JSON.stringify(message), [exceptId]);
	}

	private broadcastVisitorCount(closingId?: string) {
		const count = [...this.getConnections()].filter((connection) => connection.id !== closingId).length;
		const message: ServerMessage = { type: "visitors", count };
		this.broadcast(JSON.stringify(message));
	}
}
