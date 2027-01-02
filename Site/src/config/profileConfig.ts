import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "../utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "assets/images/avatar.png", // Relative to the /src directory. Relative to the /public directory if it starts with '/'
	name: "ux459",
	bio: "随便写写，随便看看。",
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/ux459",
		},
		{
			name: "X",
			icon: "fa7-brands:x-twitter",
			url: "https://x.com/AroCobo",
		},
		{
			name: "QQ",
			icon: "simple-icons:tencentqq",
			url: "https://wpa.qq.com/msgrd?v=3&uin=162238405&site=qq&menu=yes",
		},
		{
			name: "Mail",
			icon: "fa7-solid:envelope",
			url: "mailto:ux459@foxmail.com",
		},
		{
			name: "Bilibili",
			icon: "simple-icons:bilibili",
			url: "https://space.bilibili.com/3546557307685401",
		},
	],
});
