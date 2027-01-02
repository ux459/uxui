import { h } from "hastscript";

const REPOSITORY_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

/**
 * Renders an SSR-readable Gitee repository card. The optional client runtime
 * fills dynamic Gitee repository data only after this directive is present.
 */
export function GiteeCardComponent(properties, children) {
	if (Array.isArray(children) && children.length !== 0) return null;

	const repo = typeof properties.repo === "string" ? properties.repo : "";
	if (!REPOSITORY_PATTERN.test(repo)) return null;

	const [owner, name] = repo.split("/");
	return h(
		"a",
		{
			class: "card-github card-gitee fetch-waiting m3-state-layer not-prose",
			dataGiteeCard: true,
			dataGiteeRepo: repo,
			href: `https://gitee.com/${repo}`,
			target: "_blank",
			rel: "noopener noreferrer",
		},
		[
			h("div", { class: "gc-titlebar" }, [
				h("div", { class: "gc-titlebar-left" }, [
					h("span", { class: "gc-owner" }, [
						h("img", {
							class: "gc-avatar",
							alt: "",
							referrerPolicy: "no-referrer",
							dataGiteeAvatar: true,
						}),
						h("span", { dataGiteeOwner: true }, owner),
					]),
					h("span", { class: "gc-divider", "aria-hidden": "true" }, "/"),
					h("strong", { class: "gc-repo" }, name),
				]),
				h("span", { class: "gitee-logo", "aria-hidden": "true" }, "Gitee"),
			]),
			h("p", {
				class: "gc-description",
				dataGiteeDescription: true,
			}),
			h("div", { class: "gc-infobar", dataGiteeInfo: true }, [
				h("span", { class: "gc-stars", dataGiteeStars: true }),
				h("span", { class: "gc-forks", dataGiteeForks: true }),
				h("span", { class: "gc-license", dataGiteeLicense: true }),
				h("span", { class: "gc-language", dataGiteeLanguage: true }),
			]),
		],
	);
}
