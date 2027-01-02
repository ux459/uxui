/**
 * Cancel Swup's animated "scroll back to top" when the visitor scrolls.
 *
 * `@swup/scroll-plugin` 3.3.2 (the version `@swup/astro` resolves) drives its
 * smooth scroll with `scrl`, which only listens for `mousewheel` to abort an
 * in-flight animation. On touch devices, or when scrolling with the keyboard,
 * a drag during the animation never cancels it: every animation frame writes
 * `window.scrollTo(0, positionY)` back to the animated position, so the page
 * snaps back to the top on the next frame and the user cannot break out.
 *
 * The plugin exposes the animator as `plugin.scrl`. Cancelling it mirrors what
 * `scrl` itself does on `mousewheel`: cancel the pending animation frame, drop
 * `_raf`, call the plugin's `onCancel` (which emits Swup's `scroll:end` hook) so
 * the visit lifecycle finishes cleanly.
 */

/** Shape of the `scrl` animator we need to interrupt. */
export interface ScrlAnimator {
	_raf: number | null;
	options?: { onCancel?: () => void };
}

/** Shape of the Swup scroll plugin at runtime (3.x exposes `scrl`). */
export interface SwupScrollPluginLike {
	scrl?: ScrlAnimator;
	getRootScrollContainer?: () => HTMLElement;
	scrollTo?: (
		position: number | { top: number; left: number },
		animate?: boolean,
		scrollContainer?: Element,
	) => void;
}

/** Minimal Swup surface used to find the plugin. */
export interface SwupLike {
	findPlugin?: (name: string | unknown) => unknown;
	plugins?: unknown[];
}

export interface ScrollInterruptOptions {
	/** Current Swup instance, if the shell has booted. */
	swup: () => SwupLike | undefined;
	/** Target for the gesture listeners; defaults to `window`. */
	target?: EventTarget;
	/** Optional extra hook fired right before the animation is cancelled. */
	onInterrupt?: () => void;
}

const SCROLL_KEYS = new Set([
	"ArrowUp",
	"ArrowDown",
	"PageUp",
	"PageDown",
	"Home",
	"End",
	" ",
	"Spacebar",
]);

/** Resolve the scroll plugin instance from the Swup instance. */
export function findScrollPlugin(swup: SwupLike | undefined): SwupScrollPluginLike | undefined {
	if (!swup) return undefined;
	const byName = swup.findPlugin?.("ScrollPlugin");
	if (byName) return byName as SwupScrollPluginLike;
	const byFullName = swup.findPlugin?.("SwupScrollPlugin");
	if (byFullName) return byFullName as SwupScrollPluginLike;
	const listed = swup.plugins?.find(
		(plugin) =>
			plugin !== null &&
			typeof plugin === "object" &&
			(plugin as { name?: string }).name === "SwupScrollPlugin",
	);
	return listed as SwupScrollPluginLike | undefined;
}

/**
 * Stop the in-flight scroll animation, if there is one.
 * Returns true when an animation was actually cancelled.
 */
export function cancelScrollAnimation(plugin: SwupScrollPluginLike | undefined): boolean {
	const scrl = plugin?.scrl;
	if (!scrl || scrl._raf === null || scrl._raf === undefined) return false;
	const raf = scrl._raf;
	scrl._raf = null;
	try {
		globalThis.cancelAnimationFrame?.(raf);
	} catch {
		/* ignore environments without rAF */
	}
	scrl.options?.onCancel?.();
	return true;
}

/** True when a key event should interrupt an animated scroll. */
export function isScrollKey(event: Pick<KeyboardEvent, "key" | "ctrlKey" | "metaKey" | "altKey">): boolean {
	if (event.ctrlKey || event.metaKey || event.altKey) return false;
	return SCROLL_KEYS.has(event.key);
}

/**
 * Bind gesture listeners that cancel Swup's animated scroll.
 * Returns a cleanup function.
 */
export function bindScrollInterrupt(options: ScrollInterruptOptions): () => void {
	const target = options.target ?? window;
	let lastTouch = 0;

	const interrupt = () => {
		const plugin = findScrollPlugin(options.swup());
		if (!cancelScrollAnimation(plugin)) return;
		options.onInterrupt?.();
	};

	// touchstart: 手指按下即取消（此时还没移动，取消后浏览器原生滚动接管）
	const onTouchStart = () => {
		lastTouch = Date.now();
		interrupt();
	};
	// touchmove: 兜底，某些浏览器 touchstart 被 preventDefault 时
	const onTouchMove = () => {
		if (Date.now() - lastTouch < 300) return;
		interrupt();
	};
	const onWheel = () => interrupt();
	const onKeyDown = (event: Event) => {
		const keyEvent = event as KeyboardEvent;
		if (isScrollKey(keyEvent)) interrupt();
	};

	target.addEventListener("touchstart", onTouchStart, { passive: true });
	target.addEventListener("touchmove", onTouchMove, { passive: true });
	target.addEventListener("wheel", onWheel, { passive: true });
	target.addEventListener("keydown", onKeyDown, { passive: true });

	return () => {
		target.removeEventListener("touchstart", onTouchStart);
		target.removeEventListener("touchmove", onTouchMove);
		target.removeEventListener("wheel", onWheel);
		target.removeEventListener("keydown", onKeyDown);
	};
}
