import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts } from "~/scripts/posts";

export const GET = async (context: APIContext) =>
	rss({
		title: "deniz.blue",
		description: "Deniz's blog",
		site: context.site!,
		items: (await getPosts()).map(({ id, title, date }) => ({ title, pubDate: date, link: `/blog/${id}/` })),
	});
