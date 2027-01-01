import type { CompassConfig } from "../types/compassConfig.ts";
import { withUserConfig } from "../utils/config-overlay.ts";

export const compassConfig: CompassConfig = withUserConfig("compass", {
	enable: true,
	title: "我使用的 AI 工具",
	description: "目前在日常工作流中常用的 AI 助手与服务",
});
