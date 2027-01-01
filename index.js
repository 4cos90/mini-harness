import { runAgent } from './agent.js';

const query = process.argv[2];

if (!query) {
  console.error('用法: node index.js "你的问题"');
  process.exit(1);
}

const answer = await runAgent(query);
console.log("answer-->");
console.log(JSON.stringify(answer, null, 2));
