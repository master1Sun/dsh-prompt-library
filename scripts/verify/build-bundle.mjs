// 打包「默认人格可编辑」的端到端验证 bundle。
//
// 手法：esbuild 把 scripts/verify/test-entry.mjs（只导出 makePromptRoutes）
// 与其宿主依赖打成一个独立 ESM，@deepseek-ai/dsh-llm 换成 stub（AI 功能不在
// 验证范围内）。产物 repo/.verify-bundle.mjs 供 verify-default-persona.mjs 使用。
//
// 用法（须在 repo 目录下执行，依赖仓库内的 esbuild）：
//   node scripts/verify/build-bundle.mjs
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, "..", "..");

await build({
  entryPoints: [join(here, "test-entry.mjs")],
  outfile: join(repoRoot, ".verify-bundle.mjs"),
  bundle: true,
  format: "esm",
  platform: "node",
  target: "node22",
  alias: { "@deepseek-ai/dsh-llm": join(here, "stub-dsh-llm.mjs") },
  logLevel: "info",
});

console.log("verify bundle: repo/.verify-bundle.mjs");
