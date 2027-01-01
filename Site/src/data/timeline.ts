/**
 * 时间线页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/timelineConfig.ts 控制。
 */
import type { TimelineItem } from "@/types/timelineConfig";

export const timelineData: TimelineItem[] = [
	{
		title: "开始折腾 Spak",
		date: "2026.08 – 2026.11",
		category: "project",
		subtitle: "项目经历",
		description:
			"插件优先的 Node 运行时。内核、CLI、桌面壳、应用、模组全是包，装什么换什么自己定。",
		highlights: [
			"八十多个提交",
			"内核、CLI、桌面壳都做成包",
			"发到 npm（starpak）",
		],
		tags: ["TypeScript", "Node.js", "pnpm", "Mocha"],
		links: [
			{
				label: "Gitee 仓库",
				url: "https://gitee.com/starpak/spak",
				icon: "simple-icons:gitee",
			},
			{
				label: "npm",
				url: "https://www.npmjs.com/package/starpak",
				icon: "simple-icons:npm",
			},
		],
		icon: "material-symbols:rocket-launch-rounded",
		featured: true,
	},
	{
		title: "孤身一人 Lone v3.0.14",
		date: "2026.08 – 2026.11",
		category: "project",
		subtitle: "项目经历",
		description:
			"硬核恐怖 FPS。玩家控制器、手枪、暂停菜单、手机虚拟手柄都能跑，关卡还没做。",
		highlights: ["控制器和战斗手感调完", "手机虚拟手柄接上"],
		tags: ["Godot 4.7", "GDScript"],
		icon: "material-symbols:sports-esports-outline-rounded",
	},
	{
		title: "LingBoard 无限画布",
		date: "2026.10 – 2026.10",
		category: "project",
		subtitle: "项目经历",
		description:
			"AI 拿工具在画布上画，人只负责看；还能嵌窗口跑文本、HTML、3D 或 Lua 小游戏。",
		highlights: ["一个工程出 Android / Windows / Linux 三端"],
		tags: ["Godot 4", "GDScript"],
		icon: "material-symbols:apps-rounded",
	},
	{
		title: "Cobo Blog 上线",
		date: "2026.11 – 2026.11",
		category: "project",
		subtitle: "项目经历",
		description:
			"拿 Mizuki 主题改的博客。先把内容管线跑通，再一个页面一个页面换血。",
		highlights: [
			"qutke 预览上线",
			"项目 / 技能 / AI 工具 / 友链换血",
			"本地音乐压到每首 1MB",
		],
		tags: ["Astro", "Svelte", "Tailwind CSS", "pnpm"],
		links: [
			{
				label: "预览站",
				url: "https://tall-pine-57z8.on.qutke.cn/",
			},
		],
		icon: "material-symbols:language-rounded",
	},
	{
		title: "ThePValue 开工",
		date: "2026.11 – 至今",
		category: "project",
		subtitle: "项目经历",
		description:
			"Inside 的压迫感 + 3D 视觉小说 + 讽刺恐怖 + 横版探索，刚起工程。",
		highlights: ["v0.1.0，两个提交"],
		tags: ["Godot 4", "GDScript"],
		icon: "material-symbols:flag-rounded",
	},
];

/** 获取所有时间线数据列表 */
export function getTimelineList(): TimelineItem[] {
	return timelineData;
}
