const FEDIVERSE_WEBFINGER = "https://furry.engineer/.well-known/webfinger?resource=acct:deniz@furry.engineer";
const ALIASED_RESOURCES = new Set(["acct:deniz@deniz.blue"]);

export const answerWebfinger = async (url: URL): Promise<Response> => {
	if (!ALIASED_RESOURCES.has(url.searchParams.get("resource") ?? "")) {
		return new Response("Not found", { status: 404 });
	}
	const upstream = await fetch(FEDIVERSE_WEBFINGER, { cf: { cacheTtl: 3600 } });
	return new Response(upstream.body, {
		status: upstream.status,
		headers: { "Content-Type": "application/jrd+json", "Access-Control-Allow-Origin": "*" },
	});
};
