/**
 * 设备展示页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/devicesConfig.ts 控制。
 */
import type { DeviceItem } from "@/types/devicesConfig";

export const devicesData: DeviceItem[] = [
	{
		id: "tb331fc",
		name: "联想小新 Pad 2024 舒视版",
		brand: "Lenovo",
		category: "tablet",
		status: "active",
		specs: "11 英寸 · 90Hz 舒视屏 · 骁龙 685 · 8+128G",
		description: "主力平板，看视频看文档，类纸屏晚上刷着没那么累。",
		icon: "material-symbols:tablet-android-rounded",
		featured: true,
		link: "https://detail.zol.com.cn/series/702/160/param_10844360_0_1.html",
	},
];

/** 获取所有设备数据列表 */
export function getDevicesList(): DeviceItem[] {
	return devicesData;
}
