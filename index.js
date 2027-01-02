import { runAgent } from './agent.js';

const query = process.argv[2];

const answer = await runAgent(query);
console.log("answer-->");
console.log(JSON.stringify(answer, null, 2));
