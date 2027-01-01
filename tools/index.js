import { readTool } from './read.js';

// 加工具：照着 read.js 写一个 { definition, run }，塞进这个数组就够了
const allTools = [readTool];

// 发给模型的那份：只留声明，run 不能出现在请求里
export const toolDefs = allTools.map(t => t.definition);

export async function executeTool(name, input) {
  const tool = allTools.find(t => t.definition.name === name);
  if (!tool) throw new Error(`未知工具: ${name}`);
  return tool.run(input);
}
