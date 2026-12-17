# Rivo Prediction Market MCP Server

[![Website](https://img.shields.io/badge/website-rivo.markets-1f7a5c)](https://rivo.markets/prediction-market-mcp)
[![MCP Endpoint](https://img.shields.io/badge/MCP-Streamable%20HTTP-blue)](https://api.rivo.markets/mcp/v2)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

Remote Model Context Protocol (MCP) server for **Kalshi, Polymarket, Polymarket US, Gemini, and Hyperliquid** prediction markets, built by [RivoMarkets](https://rivo.markets).

Connect Claude, Cursor, ChatGPT, Codex, Windsurf, or any MCP SDK agent to live whale trades, ranked trader records, cross-venue market data, holdout backtesting, and paper trading bots with zero local server setup.

- **Remote endpoint:** `https://api.rivo.markets/mcp/v2`
- **Transport:** Streamable HTTP (`2025-11-25`, `2025-06-18`, `2025-03-26`, `2024-11-05`)
- **Server Card:** `https://rivo.markets/.well-known/mcp/server-card.json`
- **Full documentation:** [rivo.markets/prediction-market-mcp](https://rivo.markets/prediction-market-mcp) and [rivo.markets/docs/mcp](https://rivo.markets/docs/mcp)

## Quickstart

No API key is required to connect, list tools, run the 5 preview tools, or create an account via `sign_up`. To unlock all 19 tools, sign in with OAuth or send a Rivo API key (`rivo_live_...`) from [rivo.markets/settings](https://rivo.markets/settings).

### Claude Code

```bash
# Connect with OAuth or preview mode (no key needed)
claude mcp add --transport http rivo-markets https://api.rivo.markets/mcp/v2

# Or connect directly with a Rivo API key
claude mcp add --transport http rivo-markets https://api.rivo.markets/mcp/v2 \
  --header "Authorization: Bearer rivo_live_YOUR_KEY"
```

### Cursor, Claude Desktop, Windsurf, and JSON Clients

Add this to your MCP config file (`.cursor/mcp.json`, `claude_desktop_config.json`, etc.):

```json
{
  "mcpServers": {
    "rivo": {
      "url": "https://api.rivo.markets/mcp/v2",
      "headers": {
        "Authorization": "Bearer rivo_live_YOUR_KEY"
      }
    }
  }
}
```

### Verify Connection From Your Terminal

Run the included verification script (no API key required) to send a live MCP `initialize` and `tools/list` request to `https://api.rivo.markets/mcp/v2`:

```bash
bun run examples/verify-mcp.ts
```

## Available Tools (25)

### Free Preview and Agent Onboarding (No API Key Needed)

| Tool | Description |
| --- | --- |
| `biggest_bets_today` | Biggest bets on Kalshi or Polymarket today (preview). |
| `top_traders` | Top ranked traders by venue and window (preview). |
| `trader_record` | Inspect a public trader's delayed settled record (preview). |
| `game_bets` | This week's Kalshi NBA, NFL, or college football game bets (preview). |
| `market_odds` | Cross-venue market odds comparison (preview). |
| `sign_up` | Create a Rivo account directly from your agent and receive a checkout link. |

### Market Data and Whale Tape (Read)

| Tool | Description |
| --- | --- |
| `get_trades` | Stream recent large trades across Kalshi, Polymarket, Polymarket US, Gemini, and Hyperliquid with each trader's settled record. |
| `get_positions` | Inspect open positions currently held by winning traders. |
| `get_moves` | Find markets with rapid price moves or recent probability flips. |
| `search_markets` | Search markets across venues by keyword, category, league, or game day. |
| `get_market` | Fetch a single market's prices, orderbook summary, and top holders on each side. |
| `search_traders` | Rank traders by venue, category, win rate, settled count, and copy score. |
| `get_trader` | Inspect one trader's full settled record, category breakdown, and recent trades. |

### Backtesting and Strategy Validation (Read)

| Tool | Description |
| --- | --- |
| `backtest` | Simulate copying a trader or whale signal on settled markets with flat stakes and out-of-sample holdout checks. |

### Paper Trading and Automated Bots (Write)

All write tools operate strictly on **paper** (live market prices, zero real funds moved). To run real-money bots through your own Kalshi, Polymarket, or Hyperliquid account, use [rivo.markets/bots](https://rivo.markets/bots).

| Tool | Description |
| --- | --- |
| `place_paper_order` | Place a simulated buy or sell order at live venue prices. |
| `get_paper_account` | Check paper cash balance, open positions, and realized P&L. |
| `list_bots` | List active, paused, and archived paper bots. |
| `get_bot` | Inspect one bot's settings, positions, and skip log. |
| `get_bot_audit` | Export a bot's trade audit CSV with exact readings at every fill. |
| `create_bot` | Launch a paper trader copy bot, whale signal bot, price-rule market bot, or real-world data bot (crypto, sports, weather). |
| `update_bot` | Update sizing, rules, exits, trading hours, pause limits, or archive state. |
| `delete_bot` | Permanently delete a paper bot. |

### Account and Onboarding

| Tool | Description |
| --- | --- |
| `get_account` | Check plan status, API quota, and checkout link. |
| `send_feedback` | Send a feature request or bug report directly to Rivo. |
| `get_feedback_replies` | Read replies to submitted feedback. |

## Built-in Prompts (4)

- `what_are_whales_buying`: Summarize recent high-conviction buys across venues.
- `look_into_this_market`: Deep dive on one market's odds, moves, and top holders.
- `find_a_trader_worth_copying`: Rank traders by settled P&L, copy score, and backtest holdout.
- `test_this_idea_on_paper`: Turn a hypothesis into a holdout backtest and paper bot.

## Example Prompts to Ask Your Assistant

- *"Find the top 5 Kalshi NBA traders over the last 30 days and backtest copying each of them with a $100 flat stake and holdout check."*
- *"What markets on Kalshi and Polymarket moved more than 10 points in the last hour?"*
- *"Start a paper weather data bot on Kalshi New York City daily high (`KXHIGHNY`) that buys the holding bracket after 4pm once the high has held for 60 minutes at 90 cents or less."*
- *"Backtest copying Kalshi trades over $10,000 priced between 5 and 25 cents with holdout enabled."*

## REST API Equivalent

Every MCP tool maps 1-to-1 to Rivo's REST API at `https://api.rivo.markets/v2`:

```bash
curl https://api.rivo.markets/v2/backtest \
  -H "Authorization: Bearer rivo_live_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{"signal":{"venue":["kalshi"],"priceMin":0.05,"priceMax":0.25,"minUsd":10000},"holdout":true}'
```

For TypeScript and Python starter scripts, see [rivo-markets/kalshi-trading-bot](https://github.com/rivo-markets/kalshi-trading-bot) and [rivo-markets/kalshi-weather-bot](https://github.com/rivo-markets/kalshi-weather-bot).

## License

MIT. See [LICENSE](LICENSE).
