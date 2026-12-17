const REDIRECT_ORIGINS: Record<string, string> = {
	"/events-data": "https://events-data.deniz.blue",
	"/discord-invite": "https://discord-invite.deniz.blue",
};

export const findRedirect = (url: URL): URL | undefined => {
	for (const [prefix, origin] of Object.entries(REDIRECT_ORIGINS)) {
		if (url.pathname !== prefix && !url.pathname.startsWith(`${prefix}/`)) continue;
		const target = new URL(url.pathname.slice(prefix.length) || "/", origin);
		target.search = url.search;
		return target;
	}
	return undefined;
};
