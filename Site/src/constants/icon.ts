import type { Favicon } from "@/types/config.ts";

export const defaultFavicons: Favicon[] = [
	{
		src: "/favicon/favicon-light.svg",
		theme: "light",
		sizes: "any",
	},
	{
		src: "/favicon/favicon-dark.svg",
		theme: "dark",
		sizes: "any",
	},
];
