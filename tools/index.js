import { readTool } from './read.js';
import { writeTool } from './write.js';

const allTools = [readTool, writeTool];

export const toolDefs = allTools.map(t => t.definition);

export async function executeTool(name, input) {
  const tool = allTools.find(t => t.definition.name === name);
  if (!tool) throw new Error(`未知工具: ${name}`);
  return tool.run(input);
}
