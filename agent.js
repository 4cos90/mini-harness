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
        const tool_use_block = response.content.findLast(o => o.type === "tool_use");
        const tool_use_id = tool_use_block.id;
        const tool_result = await executeTool(tool_use_block.name, tool_use_block.input);
        messages.push({
          role: 'user',
          content: [{ type: 'tool_result', tool_use_id: tool_use_id, content: tool_result }],
        });
        break;
      default: isFinish = true; break;
    }
  }
  return messages;
}

