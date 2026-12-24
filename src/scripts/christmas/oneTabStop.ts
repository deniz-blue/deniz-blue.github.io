export const keepOneTabStop = (toolbar: HTMLElement) => {
	const buttons = () => [...toolbar.querySelectorAll<HTMLButtonElement>("button")];
	toolbar.addEventListener("keydown", (event) => {
		const all = buttons();
		const at = all.indexOf(event.target as HTMLButtonElement);
		const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: all.length - 1 }[event.key];
		if (at < 0 || to === undefined) return;
		event.preventDefault();
		all[(to + all.length) % all.length]!.focus();
	});
	toolbar.addEventListener("focusin", (event) => {
		for (const button of buttons()) button.tabIndex = button === event.target ? 0 : -1;
	});
};
