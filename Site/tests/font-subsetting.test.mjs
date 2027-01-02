import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createWoff2Subset } from "../scripts/fonts/subset-fonts.mjs";

const REPO_ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

test("creates a WOFF2 subset without a system Python dependency", async () => {
	const sourcePath = join(
		REPO_ROOT,
		"src",
		"assets",
		"fonts",
		"outfit-latin-400-normal.woff2",
	);
	const sourceFont = await readFile(sourcePath);
	const subset = await createWoff2Subset(sourceFont, "UXUI 123");

	assert.equal(subset.subarray(0, 4).toString("ascii"), "wOF2");
	assert.ok(subset.length > 0);
	assert.ok(subset.length < sourceFont.length);
});
