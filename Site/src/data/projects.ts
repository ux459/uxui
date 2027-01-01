/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "spak",
		title: "Spak",
		summary:
			"插件优先的 Node 运行时。内核从配置里装插件，应用、模组、桌面壳也都是包——装什么、换什么，自己定。",
		category: "tool",
		phase: "building",
		technologies: ["TypeScript", "Node.js", "pnpm", "Mocha"],
		icon: "material-symbols:extension-outline-rounded",
		cover: "/assets/projects/spak-cover.svg",
		coverAlt: "Spak 项目封面",
		featured: true,
		website: "https://www.npmjs.com/package/starpak",
		repository: "https://gitee.com/starpak/spak",
		year: "2026",
	},
	{
		key: "cobo-blog",
		title: "Cobo Blog",
		summary:
			"这个站本身。基于 Mizuki 主题改出来的博客，配色、动效、音乐播放器都被我拆过一遍。",
		category: "web",
		phase: "building",
		technologies: ["Astro", "Svelte", "Tailwind CSS", "Swup"],
		icon: "material-symbols:language-rounded",
		cover: "/assets/projects/coboblog.svg",
		coverAlt: "Cobo Blog 项目封面",
		featured: true,
		website: "https://cobo.zh.kg",
		year: "2026",
	},
	{
		key: "lone",
		title: "孤身一人 Lone",
		summary:
			"硬核恐怖 FPS。孤身一人进楼，死了就是死了。玩家控制器、手枪、暂停菜单和手机虚拟手柄已经能跑，关卡还没做。",
		category: "game",
		phase: "building",
		technologies: ["Godot 4.7", "GDScript", "Forward+"],
		icon: "material-symbols:sports-esports-outline-rounded",
		cover: "/assets/projects/lone.svg",
		coverAlt: "孤身一人 Lone 项目封面",
		year: "2026",
	},
	{
		key: "lingboard",
		title: "LingBoard",
		summary:
			"无限画布画板：AI 用工具在画布上作画，人只负责看；还能嵌窗口跑文本、HTML、3D 或 Lua 小游戏。一个工程出三端。",
		category: "app",
		phase: "building",
		technologies: ["Godot 4", "GDScript", "Android", "Windows", "Linux"],
		icon: "material-symbols:apps-rounded",
		cover: "/assets/projects/lingboard.svg",
		coverAlt: "LingBoard 项目封面",
		year: "2026",
	},
	{
		key: "thepvalue",
		title: "ThePValue",
		summary:
			"The People Value · 人的价值。把 Inside 的压迫感、3D 视觉小说的叙述、讽刺与恐怖、还有小小梦魇式的横版探索揉在一起，刚起工程。",
		category: "game",
		phase: "exploring",
		technologies: ["Godot 4", "GDScript", "Forward+"],
		icon: "material-symbols:explore-outline-rounded",
		cover: "/assets/projects/thepvalue.svg",
		coverAlt: "ThePValue 项目封面",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
