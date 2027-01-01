import { callLLM } from './llm.js';
import { toolDefs, executeTool } from './tools/index.js';

export async function runAgent(query) {
  const messages = [{ role: 'user', content: query }];
  let isFinish = false;
  while (!isFinish) {
    const response = await callLLM(messages, toolDefs);
    console.log("response-->");
    console.log(JSON.stringify(response, null, 2));
    messages.push({ role: 'assistant', content: response.content });
    switch (response.stop_reason) {
      case "end_turn": isFinish = true; break;
      case "tool_use":
        const tool_use_blocks = response.content.filter(o => o.type === "tool_use");
        const tool_use_results = await Promise.all(tool_use_blocks.map(async b => ({
          type: 'tool_result',
          tool_use_id: b.id,
          content: await executeTool(b.name, b.input),
        })));
        messages.push({ role: 'user', content: tool_use_results });
        break;
      default: isFinish = true; break;
    }
  }
  return messages;
}

