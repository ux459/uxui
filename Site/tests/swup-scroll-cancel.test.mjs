import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
	bindScrollInterrupt,
	cancelScrollAnimation,
	findScrollPlugin,
	isScrollKey,
} from "../src/utils/swup-scroll-cancel.ts";

const REPO_ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

function makeEmitter() {
	const listeners = new Map();
	return {
		addEventListener(type, fn) {
			if (!listeners.has(type)) listeners.set(type, new Set());
			listeners.get(type).add(fn);
		},
		removeEventListener(type, fn) {
			listeners.get(type)?.delete(fn);
		},
		dispatch(type, event = {}) {
			for (const fn of [...(listeners.get(type) ?? [])]) fn(event);
		},
		count(type) {
			return listeners.get(type)?.size ?? 0;
		},
	};
}

function makePlugin() {
	let cancelled = 0;
	const plugin = {
		name: "SwupScrollPlugin",
		scrl: {
			_raf: 42,
			options: {
				onCancel() {
					cancelled += 1;
				},
			},
		},
	};
	return { plugin, getCancelled: () => cancelled };
}

test("findScrollPlugin resolves by Swup findPlugin names and plugin list", () => {
	const { plugin } = makePlugin();
	const byShortName = {
		findPlugin: (name) => (name === "ScrollPlugin" ? plugin : undefined),
	};
	assert.equal(findScrollPlugin(byShortName), plugin);

	const byFullName = {
		findPlugin: (name) => (name === "SwupScrollPlugin" ? plugin : undefined),
	};
	assert.equal(findScrollPlugin(byFullName), plugin);

	assert.equal(findScrollPlugin({ plugins: [plugin] }), plugin);
	assert.equal(findScrollPlugin(undefined), undefined);
});

test("cancelScrollAnimation cancels the pending frame and reports Swup scroll:end", () => {
	const { plugin, getCancelled } = makePlugin();
	let cancelledFrame = null;
	const previous = globalThis.cancelAnimationFrame;
	globalThis.cancelAnimationFrame = (id) => {
		cancelledFrame = id;
	};
	try {
		assert.equal(cancelScrollAnimation(plugin), true);
		assert.equal(cancelledFrame, 42);
		assert.equal(plugin.scrl._raf, null);
		assert.equal(getCancelled(), 1);
		// 第二帧没有待取消的动画
		assert.equal(cancelScrollAnimation(plugin), false);
		assert.equal(getCancelled(), 1);
	} finally {
		globalThis.cancelAnimationFrame = previous;
	}
});

test("bindScrollInterrupt cancels the animated scroll when the visitor touches or wheels", () => {
	const { plugin, getCancelled } = makePlugin();
	const target = makeEmitter();
	let interrupts = 0;
	const cleanup = bindScrollInterrupt({
		swup: () => ({ plugins: [plugin] }),
		target,
		onInterrupt: () => {
			interrupts += 1;
		},
	});

	target.dispatch("touchstart");
	assert.equal(plugin.scrl._raf, null);
	assert.equal(getCancelled(), 1);
	assert.equal(interrupts, 1);

	// 没有正在运行的动画时不再触发
	plugin.scrl._raf = 7;
	target.dispatch("wheel");
	assert.equal(getCancelled(), 2);
	assert.equal(interrupts, 2);

	plugin.scrl._raf = 8;
	target.dispatch("keydown", { key: "PageDown" });
	assert.equal(getCancelled(), 3);

	// Ctrl+PageDown 不是滚动操作
	plugin.scrl._raf = 9;
	target.dispatch("keydown", { key: "PageDown", ctrlKey: true });
	assert.equal(getCancelled(), 3);

	cleanup();
	assert.equal(target.count("touchstart"), 0);
	assert.equal(target.count("touchmove"), 0);
	assert.equal(target.count("wheel"), 0);
	assert.equal(target.count("keydown"), 0);
});

test("isScrollKey accepts scroll keys and rejects modified keys", () => {
	assert.equal(isScrollKey({ key: " " }), true);
	assert.equal(isScrollKey({ key: "End" }), true);
	assert.equal(isScrollKey({ key: "a" }), false);
	assert.equal(isScrollKey({ key: "ArrowDown", metaKey: true }), false);
});

test("the bundled scroll animator (scrl) still relies on mousewheel alone, so our touch interrupt is needed", () => {
	// @swup/astro 解析到 @swup/scroll-plugin 3.3.2，它用 scrl 做平滑滚动，
	// 而 scrl 只在 mousewheel 上取消动画。若将来升级到自带触摸取消的版本，
	// 这个测试会失败，提醒我们回头审视 swup-scroll-cancel 是否还需要。
	const pnpmDir = join(REPO_ROOT, "node_modules", ".pnpm");
	const entries = readdirSync(pnpmDir).filter((name) => name.startsWith("scrl@"));
	assert.ok(entries.length > 0, "expected scrl in the pnpm store");
	const scrlSource = readFileSync(
		join(pnpmDir, entries[0], "node_modules", "scrl", "dist", "index.modern.js"),
		"utf8",
	);
	assert.ok(scrlSource.includes('addEventListener("mousewheel"'), "scrl cancels on mousewheel");
	assert.ok(
		!scrlSource.includes('addEventListener("touchstart"') &&
			!scrlSource.includes('addEventListener("touchmove"'),
		"scrl does not listen for touch events",
	);
});
