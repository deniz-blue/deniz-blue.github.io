import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
	loader: glob({ pattern: ["*.md", "!_*.md"], base: "./blog" }),
	schema: z.object({ date: z.coerce.date() }),
});

export const collections = { blog };
