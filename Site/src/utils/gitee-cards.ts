type GiteeRepository = {
	description: string | null;
	forks_count: number;
	language: string | null;
	license: string | { name?: string | null } | null;
	owner: { avatar_url: string | null } | null;
	stargazers_count: number;
};

const repositoryCache = new Map<string, GiteeRepository>();
const activeRequests = new Map<Element, AbortController>();
const REQUEST_TIMEOUT_MS = 10_000;
let cleanupBound = false;

function select<T extends Element>(card: Element, selector: string): T | null {
	return card.querySelector<T>(selector);
}

function setOptionalText(
	card: Element,
	selector: string,
	value: string | null,
): boolean {
	const element = select<HTMLElement>(card, selector);
	if (!element) return false;

	if (!value) {
		element.hidden = true;
		return false;
	}

	element.textContent = value;
	element.hidden = false;
	return true;
}

function formatCount(value: number): string {
	return new Intl.NumberFormat(document.documentElement.lang || undefined, {
		notation: "compact",
		maximumFractionDigits: 1,
	}).format(value);
}

function resolveLicense(license: GiteeRepository["license"]): string | null {
	if (!license) return null;
	if (typeof license === "string") return license;
	return license.name ?? null;
}

function renderRepository(
	card: HTMLElement,
	repository: GiteeRepository,
): void {
	setOptionalText(card, "[data-gitee-description]", repository.description);
	setOptionalText(
		card,
		"[data-gitee-stars]",
		formatCount(repository.stargazers_count),
	);
	setOptionalText(
		card,
		"[data-gitee-forks]",
		formatCount(repository.forks_count),
	);
	setOptionalText(
		card,
		"[data-gitee-license]",
		resolveLicense(repository.license),
	);
	setOptionalText(card, "[data-gitee-language]", repository.language);

	const info = select<HTMLElement>(card, "[data-gitee-info]");
	if (info)
		info.hidden = ![
			"[data-gitee-stars]",
			"[data-gitee-forks]",
			"[data-gitee-license]",
			"[data-gitee-language]",
		].some((selector) => !select<HTMLElement>(card, selector)?.hidden);

	const avatar = select<HTMLImageElement>(card, "[data-gitee-avatar]");
	if (avatar) {
		if (repository.owner?.avatar_url) {
			avatar.addEventListener(
				"error",
				() => {
					avatar.hidden = true;
				},
				{ once: true },
			);
			avatar.src = repository.owner.avatar_url;
			avatar.hidden = false;
		} else {
			avatar.hidden = true;
		}
	}

	card.classList.remove("fetch-waiting");
}

function hideDynamicDetails(card: HTMLElement): void {
	for (const selector of [
		"[data-gitee-description]",
		"[data-gitee-info]",
		"[data-gitee-avatar]",
	]) {
		const element = select<HTMLElement>(card, selector);
		if (element) element.hidden = true;
	}
}

function bindRequestCleanup(): void {
	if (cleanupBound) return;
	cleanupBound = true;
	document.addEventListener("swup:content:replace", () => {
		for (const controller of activeRequests.values()) controller.abort();
		activeRequests.clear();
	});
}

async function fetchRepository(
	repo: string,
	controller: AbortController,
): Promise<GiteeRepository> {
	const cached = repositoryCache.get(repo);
	if (cached) return cached;

	const response = await fetch(`https://gitee.com/api/v5/repos/${repo}`, {
		referrerPolicy: "no-referrer",
		signal: controller.signal,
	});
	if (!response.ok) throw new Error(`Gitee API returned ${response.status}`);

	const repository = (await response.json()) as GiteeRepository;
	repositoryCache.set(repo, repository);
	return repository;
}

async function hydrateCard(card: HTMLElement): Promise<void> {
	if (card.dataset.giteeState === "loading") return;
	const repo = card.dataset.giteeRepo;
	if (!repo) return;

	const controller = new AbortController();
	let timedOut = false;
	const timeout = window.setTimeout(() => {
		timedOut = true;
		controller.abort();
	}, REQUEST_TIMEOUT_MS);
	activeRequests.set(card, controller);
	card.classList.remove("fetch-error");
	card.classList.add("fetch-waiting");
	card.dataset.giteeState = "loading";
	card.setAttribute("aria-busy", "true");

	try {
		const repository = await fetchRepository(repo, controller);
		if (!card.isConnected || controller.signal.aborted) return;
		renderRepository(card, repository);
		card.dataset.giteeState = "ready";
	} catch (error) {
		if ((!controller.signal.aborted || timedOut) && card.isConnected) {
			hideDynamicDetails(card);
			card.classList.remove("fetch-waiting");
			card.classList.add("fetch-error");
			card.dataset.giteeState = "error";
			console.warn(
				timedOut
					? `Timed out loading Gitee card for ${repo}`
					: `Failed to load Gitee card for ${repo}`,
				error,
			);
		}
	} finally {
		window.clearTimeout(timeout);
		activeRequests.delete(card);
		if (card.isConnected) card.setAttribute("aria-busy", "false");
	}
}

export function initGiteeCards(root: ParentNode = document): void {
	bindRequestCleanup();
	const cards = [
		...(root instanceof HTMLElement && root.matches("[data-gitee-card]")
			? [root]
			: []),
		...root.querySelectorAll<HTMLElement>("[data-gitee-card]"),
	];
	for (const card of cards) void hydrateCard(card);
}
