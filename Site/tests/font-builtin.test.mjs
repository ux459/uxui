import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { fontConfig, resolvedFontOptions } from "../src/config/fontConfig.ts";

const PROJECT_ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

test("default font config ships every font as an in-repo local file", () => {
	assert.equal(fontConfig.mode, "custom");

	for (const family of fontConfig.fontFamilies) {
		assert.equal(
			family.source,
			"local",
			`${family.id} must not depend on the fontsource CDN at build time`,
		);

		for (const variant of family.variants) {
			const file = join(PROJECT_ROOT, variant.file);
			assert.ok(
				existsSync(file),
				`missing bundled font file for ${family.id}: ${variant.file}`,
			);
			assert.match(
				variant.file,
				/\.(?:woff2?|ttf|otf)$/i,
				`${variant.file} must be a font file`,
			);
		}
	}
});

test("resolved default roles use local variants only", () => {
	for (const [role, resolved] of Object.entries(resolvedFontOptions.roles)) {
		for (const variant of resolved.variants) {
			assert.equal(variant.source, "local", `${role} variant source`);
		}
	}
});