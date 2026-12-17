export const watchOnScreen = (element: Element, change: (onScreen: boolean) => void) =>
	new IntersectionObserver(([entry]) => change(entry?.isIntersecting ?? false)).observe(element);
