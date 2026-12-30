import { MultiServerMCPClient } from "@langchain/mcp-adapters";

const client = new MultiServerMCPClient({ telegraph: {
  transport: "stdio", command: "npx",
  args: ["-y", "@telegraphprotocol/telegraph-protocol-mcp@latest"],
  env: { TELEGRAPH_API_KEY: process.env.TELEGRAPH_API_KEY },
}});
const tools = await client.getTools();
const ask = tools.find((t) => t.name.endsWith("telegraph_ask"));

for (const question of ["What is the BTC price in USD?", "What is the weather in Enugu today?"]) {
  const start = Date.now();
  try { console.log(question, await ask.invoke({ question })); }
  catch (e) { console.log(question, "FAILED:", e.message); }
  console.log(`${Date.now() - start} ms`);
}
await client.close();