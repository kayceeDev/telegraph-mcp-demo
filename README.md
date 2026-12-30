# Telegraph MCP Demo

A small LangChain script that asks [Telegraph](https://telegraphprotocol.com) live questions through its MCP server. I built it to try the developer experience first-hand: setup, payment, routing and answer quality.

Runs on Telegraph's **testnet**, so no real money is involved.

## How it works

```
demo.mjs -> Telegraph MCP server (local, stdio) -> Telegraph -> ranked providers ("miners")
```

The script calls the `telegraph_ask` tool with a plain-language question and prints the answer, providers used, cost, receipts and response time.

## Run it

You need Node.js 20+, an [Anjoman](https://anjoman.ai) account, an API key and a funded test balance.

1. Create a key on the API keys page.
2. Claim test USDC and make sure it shows in your account balance.
3. Install and run:

```bash
npm install
export TELEGRAPH_API_KEY=your_key_here
node demo.mjs
```

## Results

One run on 30 December 2026 with MCP server v2.4.5.

| Question | Answer | Providers paid | Cost | Time |
|---|---|---|---|---|
| BTC price in USD | About $48,990 | 2 | $0.02 | 23.8 s |
| Weather in Enugu today | Cloudy, mostly dry, 22.5–33.4 °C | 1 | $0.01 | 22.1 s |

These are test-balance costs. I have not independently verified the answers.

## What worked well

- One tool call handled intent detection and provider selection. I did not integrate any provider myself.
- The BTC answer compared two providers, which differed by about 0.18%.
- The weather answer was open about its limits: one source, no chance-of-rain figure and no current temperature.
- Each response included the cost and receipt hashes, so spending is traceable.

## Friction and suggestions

| What happened | Suggestion |
|---|---|
| My first run failed with `Insufficient escrow balance`. | Show the balance and a funding link right after key creation. |
| The error said the call "costs $0.26", but the successful asks cost $0.02 and $0.01. $0.26 is the default maximum budget. | Word it as "requires up to $0.26 available" and show the typical cost. |
| Each simple question took over 20 seconds. | Offer a faster path for simple lookups and document expected response times. |
| The BTC summary gave a range of $48,950 - $49,000, but one provider's figure ($48,904.98) fell below it. | Check summary text against the raw provider values. |
| No current temperature for Enugu: the answer said two providers failed to return one. | Surface provider errors and add fallback coverage for this location. |

## Next steps

- Repeat each question several times to measure typical response time and reliability.
- Compare answers against independent sources.
- Try `telegraph_ask_miner` to compare speed and cost with automatic routing.