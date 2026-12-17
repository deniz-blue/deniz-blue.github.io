import { getCollection, render } from "astro:content";

export const getPosts = async () => {
	const entries = await getCollection("blog");
	const posts = await Promise.all(
		entries.map(async (entry) => {
			const { Content, headings } = await render(entry);
			const title = headings.find((heading) => heading.depth === 1)?.text ?? entry.id;
			return { id: entry.id, title, Content };
		}),
	);
	return posts.toSorted((a, b) => a.id.localeCompare(b.id));
};
