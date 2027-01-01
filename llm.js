import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic();

const MODEL = 'deepseek-v4.1-flash-1017';
const MAX_TOKENS = 16000;

export async function callLLM(messages, tools) {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    tools,
    messages,
  });
  return response;
}
