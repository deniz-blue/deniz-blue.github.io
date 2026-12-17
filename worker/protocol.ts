export type ClientMessage = { type: "move"; x: number; y: number } | { type: "leave" };

export type ServerMessage =
	| { type: "move"; id: string; hue: number; x: number; y: number }
	| { type: "leave"; id: string }
	| { type: "visitors"; count: number };
