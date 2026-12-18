// 测试入口：仅暴露 routes 工厂，供独立验证脚本使用。
// @deepseek-ai/dsh-llm 由 esbuild alias 指向 stub（AI 相关功能不在本次验证范围内）。
import { makePromptRoutes } from "../../src/host/routes.js";

export { makePromptRoutes };
