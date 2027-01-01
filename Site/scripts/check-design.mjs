import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// DESIGN.md 位于仓库根，故在仓库根目录执行 lint。
const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

const args = [
	"--yes",
	"-p",
	"@google/design.md",
	"designmd",
	"lint",
	"DESIGN.md",
];

if (process.platform === "win32") {
	execFileSync(
		process.env.ComSpec || "cmd.exe",
		["/d", "/s", "/c", `npx.cmd ${args.join(" ")}`],
		{
			cwd: repoRoot,
			stdio: "inherit",
		},
	);
} else {
	execFileSync("npx", args, { cwd: repoRoot, stdio: "inherit" });
}
