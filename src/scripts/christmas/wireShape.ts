const BULBS_PER_SWAG = 3;
const INSET = 6;

type Shape = { swag: number; anchor: number; sag: number };

const shapeFor = (width: number): Shape => (width < 500 ? { swag: 96, anchor: 0, sag: 5 } : { swag: 128, anchor: 0, sag: 9 });

const swagsFor = (width: number, swag: number) => {
	const count = Math.max(1, Math.round((width - 2 * INSET) / swag));
	const span = (width - 2 * INSET) / count;
	return Array.from({ length: count }, (_, index) => ({ from: INSET + index * span, to: INSET + (index + 1) * span }));
};

export const wireShape = (width: number) => {
	const { swag, anchor, sag } = shapeFor(width);
	const swags = swagsFor(width, swag);
	const curves = swags.map(({ from, to }) => `Q${(from + to) / 2} ${anchor + 2 * sag} ${to} ${anchor}`).join("");
	const bulbs = swags.flatMap(({ from, to }) =>
		Array.from({ length: BULBS_PER_SWAG }, (_, index) => {
			const along = (index + 0.5) / BULBS_PER_SWAG;
			return { x: from + (to - from) * along, y: anchor + 4 * sag * along * (1 - along) };
		}),
	);
	return { path: `M0 ${anchor}L${INSET} ${anchor}${curves}L${width} ${anchor}`, height: anchor + sag + 3, bulbs };
};
