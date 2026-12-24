import { readFile, writeFile } from "node:fs/promises";
import { parseBlockbenchModel } from "./blockbench.ts";
import { convertAccessory } from "./avatar.ts";

const SOURCE = new URL("./santaHat.bbmodel", import.meta.url);
const OUTPUT = new URL("../../src/assets/avatar/santaHat.json", import.meta.url);

const model = parseBlockbenchModel(await readFile(SOURCE, "utf8"));
await writeFile(OUTPUT, `${JSON.stringify(await convertAccessory(model, "Head"), undefined, "\t")}\n`);
console.log(`wrote ${OUTPUT.pathname}`);
