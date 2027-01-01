/**
 * 技能页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/skillsConfig.ts 控制。
 */
import type { SkillItem } from "@/types/skillsConfig";

export const skillsData: SkillItem[] = [
	{
		name: "TypeScript",
		description: "红线一冒就知道写错了，不用跑。",
		icon: "simple-icons:typescript",
		category: "frontend",
		level: "advanced",
	},
	{
		name: "JavaScript",
		description: "能跑就行。别问为什么。",
		icon: "simple-icons:javascript",
		category: "frontend",
		level: "intermediate",
	},
	{
		name: "Astro",
		description: "嗯...九九成↘稀罕物↗",
		icon: "simple-icons:astro",
		category: "frontend",
		level: "intermediate",
	},
	{
		name: "Svelte",
		description: "编译完直接开干，虚拟 DOM 那套没有。",
		icon: "simple-icons:svelte",
		category: "frontend",
		level: "intermediate",
	},
	{
		name: "Tailwind CSS",
		description: "class 糊一脸，看着丑，改着快。",
		icon: "simple-icons:tailwindcss",
		category: "frontend",
		level: "intermediate",
	},
	{
		name: "Node.js",
		description: "也就多进程异步好点了",
		icon: "simple-icons:nodedotjs",
		category: "backend",
		level: "advanced",
	},
	{
		name: "pnpm",
		description: "硬链接一套，node_modules 不吃硬盘了。",
		icon: "simple-icons:pnpm",
		category: "backend",
		level: "intermediate",
	},
	{
		name: "Mocha",
		description: "绿了能睡，红了就改。",
		icon: "simple-icons:mocha",
		category: "backend",
		level: "beginner",
	},
	{
		name: "Godot 4",
		description: "哦，别给我说这个，真的很烦",
		icon: "simple-icons:godotengine",
		category: "game",
		level: "advanced",
	},
	{
		name: "GDScript",
		description: "像 Python 的引擎亲儿子，写起来不费劲。",
		icon: "material-symbols:code-rounded",
		category: "game",
		level: "advanced",
	},
	{
		name: "Git",
		description: "八十多个提交，回滚是最后的体面。",
		icon: "simple-icons:git",
		category: "tools",
		level: "advanced",
	},
	{
		name: "Linux",
		description: "拒绝Windows",
		icon: "simple-icons:linux",
		category: "tools",
		level: "intermediate",
	},
	{
		name: "FFmpeg",
		description: "参数全靠背，一长串敲完才敢回车。",
		icon: "simple-icons:ffmpeg",
		category: "tools",
		level: "intermediate",
	},
	{
		name: "Cloudflare Pages",
		description: "构建完一条命令，备案？不存在的。",
		icon: "simple-icons:cloudflarepages",
		category: "tools",
		level: "beginner",
	},
	{
		name: "SVG",
		description: "封面全是手搓的，画图软件一个没开。",
		icon: "simple-icons:svg",
		category: "other",
		level: "intermediate",
	},
	{
		name: "Markdown",
		description: "纯文本手打，符号一写就排版。",
		icon: "simple-icons:markdown",
		category: "other",
		level: "advanced",
	},
];

/** 获取所有技能数据列表 */
export function getSkillsList(): SkillItem[] {
	return skillsData;
}
