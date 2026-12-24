export const listenForBrushes = (brush: (clientX: number, clientY: number) => void) => {
	const brushPointer = (event: PointerEvent) => {
		if (event.pointerType !== "touch") brush(event.clientX, event.clientY);
	};
	const brushTouches = (event: TouchEvent) => {
		for (const touch of event.changedTouches) brush(touch.clientX, touch.clientY);
	};
	addEventListener("pointermove", brushPointer, { passive: true });
	addEventListener("pointerdown", brushPointer, { passive: true });
	addEventListener("touchstart", brushTouches, { passive: true });
	addEventListener("touchmove", brushTouches, { passive: true });
};
