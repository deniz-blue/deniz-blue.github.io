import css from "~/styles/christmas.css?inline";
import { hatTextureCss, putOnHat } from "~/scripts/christmas/hat";
import { letItSnow } from "~/scripts/christmas/sky";
import { snowOnDecorations, trimCard } from "~/scripts/christmas/trim";
import { prefersReducedMotion } from "~/scripts/motion";

const adoptStyles = (text: string) => {
	const sheet = new CSSStyleSheet();
	sheet.replaceSync(text);
	document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
};

export const dressForChristmas = () => {
	adoptStyles(css + hatTextureCss());
	trimCard();
	snowOnDecorations();
	putOnHat();
	if (!prefersReducedMotion()) letItSnow();
};
