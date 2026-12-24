const MAX_FALLING = 60;
const FALL_PIXELS = 46;

export const createFlakeDropper = (parent: HTMLElement) => {
	let falling = 0;
	return (x: number, y: number, size: number) => {
		if (falling >= MAX_FALLING) return;
		falling += 1;
		const flake = document.createElement("span");
		flake.className = "christmas-flake";
		flake.style.cssText = `left:${x}px;top:${y}px;width:${size}px;height:${size}px`;
		parent.append(flake);
		const drift = (Math.random() - 0.5) * 36;
		const drop = FALL_PIXELS * (0.6 + Math.random());
		const animation = flake.animate(
			[
				{ translate: "0 0", opacity: 0.95 },
				{ translate: `${drift * 0.7}px ${drop * 0.25}px`, opacity: 0.85, offset: 0.4 },
				{ translate: `${drift}px ${drop}px`, opacity: 0 },
			],
			{ duration: 600 + Math.random() * 600, easing: "cubic-bezier(0.4, 0, 1, 1)" },
		);
		animation.onfinish = animation.oncancel = () => {
			falling -= 1;
			flake.remove();
		};
	};
};
