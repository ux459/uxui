/**
 * 入场动效运行时（大幅阶段性入场 + 滚动触发）。
 *
 * 约定：
 * - 组件只需在根节点写 `data-entrance="rise|tilt|zoom|pop|left|right|mask|text"`；
 * - 可选 `data-entrance-delay="120"` 指定相对延迟（ms），其余元素按观察批次
 *   的 DOM 顺序自动 70ms 阶梯级联，形成「阶段式」入场；
 * - 元素进入视口（底部留 8% 提前量）才触发，进入后写入
 *   `data-entrance-state="entered"` 并设置 `--entrance-delay`，CSS 负责播动画；
 * - `html.motion-ready` 由 Layout 头部内联脚本添加（无 JS / 减少动效时不加），
 *   初始隐藏态与动画全部在 entrance.css 中，JS 只负责观察与触发；
 * - Swup 局部换页与 Svelte 过滤重渲染通过 MutationObserver + swup 事件重扫；
 * - 用 data 属性而不是 class 记录状态，避免 Svelte hydration 重写 class 时丢失；
 * - Markdown 容器（`data-markdown-entrance`）的直接子块自动分配 text/mask/rise 变体。
 */

const ENTRANCE_SELECTOR = "[data-entrance]";
const MARKDOWN_SELECTOR = ".custom-md[data-markdown-entrance]";
const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 8;

const observed = new Set<Element>();
const entered = new WeakSet<Element>();
const pendingRoots = new Set<Element>();

let observer: IntersectionObserver | null = null;
let mutationObserver: MutationObserver | null = null;
let bound = false;
let scanFrame = 0;

declare global {
	interface Window {
		__uxuiEntranceReady?: boolean;
	}
}

function isReducedMotion(): boolean {
	if (typeof window === "undefined") return true;
	return (
		window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
		document.documentElement.classList.contains("motion-reduced")
	);
}

function revealNow(el: Element): void {
	if (entered.has(el)) return;
	entered.add(el);
	observed.delete(el);
	observer?.unobserve(el);
	(el as HTMLElement).style.removeProperty("--entrance-delay");
	el.setAttribute("data-entrance-state", "entered");
}

function applyEntrance(el: Element, batchIndex: number): void {
	if (entered.has(el)) return;
	entered.add(el);
	observed.delete(el);
	observer?.unobserve(el);

	const explicit = el.getAttribute("data-entrance-delay");
	const parsed = explicit === null ? Number.NaN : Number.parseFloat(explicit);
	const delay = Number.isFinite(parsed)
		? Math.max(0, parsed)
		: Math.min(batchIndex, MAX_STAGGER_STEPS) * STAGGER_MS;

	if (isReducedMotion()) {
		(el as HTMLElement).style.removeProperty("--entrance-delay");
	} else if (delay > 0) {
		(el as HTMLElement).style.setProperty("--entrance-delay", `${delay}ms`);
	} else {
		(el as HTMLElement).style.removeProperty("--entrance-delay");
	}
	el.setAttribute("data-entrance-state", "entered");
}

function compareDocumentOrder(a: Element, b: Element): number {
	if (a === b) return 0;
	const position = a.compareDocumentPosition(b);
	if (position & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
	if (position & Node.DOCUMENT_POSITION_PRECEDING) return 1;
	return 0;
}

function handleIntersections(entries: IntersectionObserverEntry[]): void {
	const incoming = entries
		.filter((entry) => entry.isIntersecting && !entered.has(entry.target))
		.map((entry) => entry.target)
		.sort(compareDocumentOrder);

	incoming.forEach((el, index) => {
		applyEntrance(el, index);
	});
}

function variantForMarkdownBlock(el: Element): string {
	const tag = el.tagName;
	if (/^H[1-6]$/.test(tag)) return "mask";
	if (["PRE", "FIGURE", "TABLE", "DIV", "BLOCKQUOTE"].includes(tag)) {
		return "rise";
	}
	return "text";
}

/** 给 Markdown 直接子块打上入场标记（只在首次扫描时执行） */
function prepareMarkdownBlocks(container: Element): void {
	if (container.getAttribute("data-markdown-entrance-ready") !== null) return;
	const blocks = Array.from(container.children).filter(
		(child) =>
			child instanceof HTMLElement &&
			!child.hasAttribute("data-entrance") &&
			!child.matches(
				"script, style, link, template, .sr-only, [data-no-entrance]",
			),
	);
	for (const block of blocks) {
		block.setAttribute("data-entrance", variantForMarkdownBlock(block));
	}
	container.setAttribute("data-markdown-entrance-ready", "");
}

function collectCandidates(root: ParentNode): Element[] {
	if (root instanceof Element && root.matches(ENTRANCE_SELECTOR)) {
		return [root, ...Array.from(root.querySelectorAll(ENTRANCE_SELECTOR))];
	}
	if (root instanceof Document || root instanceof DocumentFragment) {
		return Array.from(root.querySelectorAll(ENTRANCE_SELECTOR));
	}
	return Array.from(root.querySelectorAll(ENTRANCE_SELECTOR));
}

/** 扫描 root 下的所有入场元素并开始观察 */
export function scanEntrance(root: ParentNode = document): void {
	if (!observer || typeof window === "undefined") return;

	const markdownRoots =
		root instanceof Element && root.matches(MARKDOWN_SELECTOR)
			? [root]
			: Array.from(root.querySelectorAll(MARKDOWN_SELECTOR));
	for (const container of markdownRoots) prepareMarkdownBlocks(container);

	for (const el of collectCandidates(root)) {
		if (entered.has(el) || observed.has(el)) continue;
		if (isReducedMotion()) {
			revealNow(el);
			continue;
		}
		observed.add(el);
		observer.observe(el);
	}
}

function flushPendingRoots(): void {
	scanFrame = 0;
	if (pendingRoots.size === 0) return;
	const roots = Array.from(pendingRoots);
	pendingRoots.clear();
	for (const root of roots) {
		if (root.isConnected) scanEntrance(root);
	}
	// 动态插入 / Swup 换页后，首屏新节点同样做一次位置补漏
	window.requestAnimationFrame(flushScrollCheck);
}

function scheduleScan(root: Element): void {
	pendingRoots.add(root);
	if (scanFrame) return;
	scanFrame = window.requestAnimationFrame(flushPendingRoots);
}

function handleMutations(records: MutationRecord[]): void {
	for (const record of records) {
		for (const node of record.addedNodes) {
			if (node instanceof Element) scheduleScan(node);
		}
	}
}

function handleContentReplaced(): void {
	scanEntrance(document);
}

// 快速滚动（键盘 End / 拖动滚动条）可能让中间元素从未与视口相交，
// IntersectionObserver 不会触发，内容会永远隐藏；这里在每次滚动帧
// 补一次位置检查：凡已滚过视口上沿或正在视口内的元素立即入场。
let scrollFrame = 0;

function flushScrollCheck(): void {
	scrollFrame = 0;
	if (isReducedMotion() || observed.size === 0) return;
	const viewportBottom = window.innerHeight;
	const skipped = [...observed].filter((el) => {
		const rect = el.getBoundingClientRect();
		// 无尺寸元素（display:none 等）交给 IntersectionObserver / 显示后再触发
		if (rect.width === 0 && rect.height === 0) return false;
		return rect.top < viewportBottom;
	});
	skipped.sort(compareDocumentOrder);
	skipped.forEach((el, index) => {
		applyEntrance(el, index);
	});
}

function handleScroll(): void {
	if (scrollFrame) return;
	scrollFrame = window.requestAnimationFrame(flushScrollCheck);
}

/** 启动入场动效运行时（Layout 加载时调用一次） */
export function bindEntrance(): void {
	if (
		bound ||
		typeof window === "undefined" ||
		typeof document === "undefined"
	) {
		return;
	}
	bound = true;

	if (typeof IntersectionObserver === "undefined") {
		document.documentElement.classList.remove("motion-ready");
		window.__uxuiEntranceReady = true;
		return;
	}

	observer = new IntersectionObserver(handleIntersections, {
		rootMargin: "0px 0px -8% 0px",
		threshold: 0.01,
	});

	const start = () => {
		// 兜底计时器可能先移除 motion-ready（模块加载超过兜底时长），
		// 此时重新挂上，保证慢网络下拿到动画；减少动效时保持不挂载。
		const root = document.documentElement;
		if (!isReducedMotion() && !root.classList.contains("motion-ready")) {
			root.classList.add("motion-ready");
		}
		scanEntrance(document);
		window.__uxuiEntranceReady = true;
		// 首屏补一次位置检查：极端情况下（浏览器 IO 批处理延迟、元素在
		// 观察器建立前已进入视口）也能立刻入场，无需用户先滚一下屏幕。
		window.requestAnimationFrame(flushScrollCheck);

		if (mutationObserver) return;
		mutationObserver = new MutationObserver(handleMutations);
		mutationObserver.observe(document.body, {
			childList: true,
			subtree: true,
		});

		// Swup 局部换页时容器替换不走整页刷新，主动重扫一次并补一次下一帧扫描
		document.addEventListener("swup:content:replace", () => {
			handleContentReplaced();
			window.requestAnimationFrame(handleContentReplaced);
		});
		document.addEventListener("swup:page:view", () => {
			window.requestAnimationFrame(handleContentReplaced);
		});

		window.addEventListener("scroll", handleScroll, { passive: true });

		window
			.matchMedia("(prefers-reduced-motion: reduce)")
			.addEventListener?.("change", (event) => {
				if (event.matches) {
					for (const el of document.querySelectorAll(ENTRANCE_SELECTOR)) {
						revealNow(el);
					}
				}
			});
	};

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", start, { once: true });
	} else {
		start();
	}
}
