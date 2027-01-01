/**
 * 友情链接数据配置（结构与 Mizuki 同款，便于互相迁移）。
 * 用于管理友情链接页面的数据：src/pages/friends.astro → organisms/FriendSection。
 *
 * 添加友链：在 friendsData 中追加一项即可，页面 / 筛选标签自动生成。
 * tags 会聚合为页面顶部的筛选 chip（OR 命中：选中多个标签时命中任一即显示）。
 */
export interface FriendItem {
	id: number;
	title: string;
	imgurl: string;
	desc: string;
	siteurl: string;
	tags: string[];
}

// 友情链接数据
export const friendsData: FriendItem[] = [
	{
		id: 1,
		title: "B 站空间",
		imgurl: "/assets/friends/bilibili.webp",
		desc: "更新随缘，催更无效。",
		siteurl: "https://space.bilibili.com/3546557307685401",
		tags: ["B站"],
	},
	{
		id: 2,
		title: "Cobo Blog",
		imgurl: "/assets/projects/coboblog.svg",
		desc: "这个站自己。一个废物的 blog 而已✌︎㋡",
		siteurl: "https://cobo.zh.kg",
		tags: ["博客"],
	},
	{
		id: 3,
		title: "Spak",
		imgurl: "/assets/friends/spak-icon.svg",
		desc: "插件优先的 Node 运行时，内核、CLI、桌面壳全是包。",
		siteurl: "https://gitee.com/starpak/spak",
		tags: ["运行时"],
	},
	{
		id: 4,
		title: "Mizuki 主题文档",
		imgurl: "/assets/friends/mizuki.webp",
		desc: "这站的地基，拆之前先看它。",
		siteurl: "https://docs.mizuki.mysqil.com/",
		tags: ["主题"],
	},
];

// 获取所有友情链接数据（稳定顺序，测试可复现）
export function getFriendsList(): FriendItem[] {
	return friendsData;
}

// 获取随机排序的友情链接数据（避免固定排序，按需使用）
export function getShuffledFriendsList(): FriendItem[] {
	const shuffled = [...friendsData];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}
