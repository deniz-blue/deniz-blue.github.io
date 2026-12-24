export const PILE_OVERHANG = 3;

export const pileOutline = (heights: number[], width: number, base: number) => {
	const step = width / Math.max(1, heights.length - 1);
	const points = heights.map((height, column) => ({ x: column * step, y: base - height }));
	const curves = points.slice(1).map((point, index) => {
		const before = points[index]!;
		return `Q${before.x.toFixed(1)} ${before.y.toFixed(1)} ${((before.x + point.x) / 2).toFixed(1)} ${((before.y + point.y) / 2).toFixed(1)}`;
	});
	const bottom = base + PILE_OVERHANG;
	return `M0 ${bottom}L0 ${points[0]!.y.toFixed(1)}${curves.join("")}L${width} ${points.at(-1)!.y.toFixed(1)}L${width} ${bottom}Z`;
};
