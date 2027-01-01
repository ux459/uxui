/**
 * 站点罗盘数据（本地数据源）。
 * 用途：src/pages/compass.astro → organisms/CompassSection → molecules/CompassTile。
 * 添加站点：往对应 Shelf.entries 追加一项；数组顺序即展示顺序。
 * - icon：Iconify 名（material-symbols:xxx）或图片 URL（http(s)/绝对路径）；
 *   省略时瓷砖显示 label 首字母 tonal 块（不自动抓取 favicon）。
 * - image：用户自定义图片 URL（http(s)/绝对路径），优先于 icon 渲染；
 *   加载失败自动降级为首字母块。
 *
 * 当前内容：我使用的 AI 工具（沿用旧站 ai-tools 页）。
 */

/** 单条站点记录 */
export interface CompassEntry {
	/** 站点名（瓷砖标题） */
	label: string;
	/** 外链地址 */
	href: string;
	/** 一句话说明（瓷砖副行；省略则显示域名） */
	note?: string;
	/** 图标：Iconify 名或图片 URL；省略 = 首字母兜底 */
	icon?: string;
	/** 用户自定义图片（http(s)/绝对路径）：优先于 icon 渲染；省略则走 icon/首字母 */
	image?: string;
}

/** 分组（Shelf = 罗盘上的收纳格） */
export interface CompassShelf {
	/** 锚点 id（字母数字，作分组定位与跳转） */
	key: string;
	/** 分组名 */
	name: string;
	/** 分组图标（Iconify 名，SectionTitle 行首） */
	icon?: string;
	/** 分组副文案（标题下弱文本，可选） */
	blurb?: string;
	entries: CompassEntry[];
}

export const compassData: CompassShelf[] = [
	{
		key: "ai",
		name: "AI 工具",
		icon: "material-symbols:smart-toy-outline-rounded",
		blurb: "目前在日常工作流中常用的 AI 助手与服务",
		entries: [
			{
				label: "DeepSeek Chat",
				href: "https://chat.deepseek.com",
				note: "每天 · 最常用的 AI 聊天工具。",
				icon: "simple-icons:deepseek",
			},
			{
				label: "Operit",
				href: "https://github.com/AAswordman/Operit",
				note: "偶尔 · 已经成为过去式了。之前喜欢用的 harness，因为 bug 太多，被我抛弃了。",
				icon: "material-symbols:smart-toy-outline-rounded",
			},
			{
				label: "opencode",
				href: "https://github.com/sst/opencode",
				note: "每天 · 哦，不不不，竟然是真神！",
				icon: "simple-icons:opencode",
			},
			{
				label: "opencode2",
				href: "https://opencode.ai",
				note: "每周 · 感觉没添加什么，但也不错了。",
				icon: "simple-icons:opencode",
			},
			{
				label: "Dsh",
				href: "https://github.com/deepseek-ai/deepseek-harness",
				note: "每天 · DeepSeek Harness。梁圣牛逼！",
				icon: "simple-icons:deepseek",
			},
			{
				label: "Qwen Code CLI",
				href: "https://github.com/QwenLM/qwen-code",
				note: "偶尔 · 这可是我的启蒙老师口牙！",
				icon: "simple-icons:qwen",
			},
		],
	},
];
