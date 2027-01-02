import assert from "node:assert/strict";
import { test } from "node:test";

import { siteMarkdownProcessor } from "../../../../src/utils/markdown-processor.mjs";

const renderer = await siteMarkdownProcessor.createRenderer({});

async function render(markdown) {
	const { code } = await renderer.render(markdown);
	return code;
}

test("renders a validated Gitee repository card with an SSR link", async () => {
	const html = await render('::gitee{repo="starpak/spak"}');

	assert.match(
		html,
		/<a[^>]+class="card-github card-gitee fetch-waiting m3-state-layer not-prose"/,
	);
	assert.match(html, /data-gitee-card=""/);
	assert.match(html, /data-gitee-repo="starpak\/spak"/);
	assert.match(html, /href="https:\/\/gitee\.com\/starpak\/spak"/);
	assert.match(html, /rel="noopener noreferrer"/);
});

test("rejects invalid Gitee repositories without producing a card", async () => {
	const html = await render('::gitee{repo="not-a-repository"}');

	assert.doesNotMatch(html, /data-gitee-card/);
});
