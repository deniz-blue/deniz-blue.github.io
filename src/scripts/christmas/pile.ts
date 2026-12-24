export type Pile = { limits: number[]; heights: number[] };
export type Removed = { column: number; amount: number };

const EDGE_COLUMNS = 3;
const STARTING_SHARE = 0.5;
const GRAIN = 0.2;
const SPOTS_PER_SETTLE = 0.09;

const unevenness = (column: number) =>
	0.7 + 0.18 * Math.sin(column * 0.31) + 0.12 * Math.sin(column * 0.83 + 2);

const edgeTaper = (column: number, columns: number) => Math.min(1, (Math.min(column, columns - 1 - column) + 1) / EDGE_COLUMNS);

export const createPile = (columns: number, depth: number, share = STARTING_SHARE): Pile => {
	const limits = Array.from({ length: columns }, (_, column) => depth * unevenness(column) * edgeTaper(column, columns));
	return { limits, heights: limits.map((limit) => limit * share) };
};

export const settle = ({ limits, heights }: Pile, random: () => number): Pile => {
	const landed = new Set(Array.from({ length: Math.ceil(heights.length * SPOTS_PER_SETTLE) }, () => Math.floor(random() * heights.length)));
	const share = (column: number) => (landed.has(column) ? 1 : landed.has(column - 1) || landed.has(column + 1) ? 0.5 : 0);
	return { limits, heights: heights.map((height, column) => Math.min(limits[column]!, height + GRAIN * share(column))) };
};

export const isFull = ({ limits, heights }: Pile) => heights.every((height, column) => height >= limits[column]!);

export const knockOff = ({ limits, heights }: Pile, center: number, radius: number): { pile: Pile; removed: Removed[] } => {
	const kept = heights.map((height, column) => {
		const distance = Math.abs(column - center) / radius;
		return distance >= 1 ? height : height * Math.max(0, distance * 2 - 1) ** 2;
	});
	const removed = heights
		.map((height, column) => ({ column, amount: height - kept[column]! }))
		.filter(({ amount }) => amount > 0);
	return { pile: { limits, heights: kept }, removed };
};
