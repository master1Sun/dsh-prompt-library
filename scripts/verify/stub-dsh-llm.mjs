// @deepseek-ai/dsh-llm 的最小 stub：仅满足 ai.ts 的 import 形状。
// AI 润色/生成不在本次验证范围内，只要模块能加载即可。
export class BlockAssembler {
  constructor() {
    this.blocks = [];
  }
  push(b) {
    this.blocks.push(b);
    return this;
  }
  toString() {
    return this.blocks.map((b) => (typeof b === "string" ? b : (b?.text ?? ""))).join("");
  }
}

export function createUserMessage(content) {
  return { role: "user", content };
}
