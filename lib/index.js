import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "保额计算";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "cover_calc",
    description: "保额计算：按参数返回家庭保险规划方案。",
    parameters: {"income":{"type":"number","description":"年收入（元），默认200000"},"debt":{"type":"number","description":"负债（房贷等，元），默认1000000"},"years":{"type":"number","description":"覆盖年数，默认5"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const income = Number(a.income) || 200000;
  const debt = Number(a.debt) || 1000000;
  const years = Number(a.years) || 5;
  const lifeCover = income * years + debt;
  const criticalCover = Math.max(income * 3, 500000);
  return { output: { annualIncome: income, debt, lifeCover: lifeCover, criticalIllnessCover: criticalCover, note: "寿险保额=年收入×5+负债（覆盖家庭5年生活+房贷）；重疾保额≥年收入×3或50万。" } };
})(args),
  }));
}

export { apply, inject, name };
