import "@zachleat/snow-fall";

const WIDE_FLAKES = 36;
const NARROW_FLAKES = 12;
const NARROW_WIDTH = "(width < 45rem)";

export const letItSnow = () => {
	const snow = document.createElement("snow-fall");
	snow.setAttribute("count", String(matchMedia(NARROW_WIDTH).matches ? NARROW_FLAKES : WIDE_FLAKES));
	snow.setAttribute("aria-hidden", "true");
	snow.className = "christmas-sky";
	document.documentElement.append(snow);
};
