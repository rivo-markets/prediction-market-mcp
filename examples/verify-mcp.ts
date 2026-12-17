/**
 * Verify connectivity to Rivo's remote MCP server (https://api.rivo.markets/mcp/v2).
 * Works with zero API key (lists available tools in preview mode) or with RIVO_API_KEY set.
 *
 * Usage:
 *   bun run examples/verify-mcp.ts
 *   RIVO_API_KEY=rivo_live_... bun run examples/verify-mcp.ts
 */

const ENDPOINT = process.env.RIVO_MCP_URL ?? "https://api.rivo.markets/mcp/v2";
const API_KEY = process.env.RIVO_API_KEY;

async function rpc(method: string, params: Record<string, unknown> = {}, id = 1) {
  const headers: Record<string, string> = {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
  };
  if (API_KEY) headers.authorization = `Bearer ${API_KEY}`;

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify({ jsonrpc: "2.0", id, method, params }),
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} from ${ENDPOINT}: ${await res.text()}`);
  }

  const contentType = res.headers.get("content-type") ?? "";
  const raw = await res.text();
  if (contentType.includes("text/event-stream")) {
    const dataLine = raw
      .split("\n")
      .find((line) => line.startsWith("data:"))
      ?.slice(5)
      .trim();
    if (!dataLine) throw new Error("Empty SSE response from MCP server");
    return JSON.parse(dataLine);
  }
  return JSON.parse(raw);
}

async function main() {
  console.log(`Connecting to ${ENDPOINT} (${API_KEY ? "authenticated" : "preview mode"})...`);

  const init = await rpc(
    "initialize",
    {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "rivo-mcp-verifier", version: "1.0.0" },
    },
    1,
  );
  console.log("Server:", init.result?.serverInfo ?? init);

  const list = await rpc("tools/list", {}, 2);
  const tools = (list.result?.tools ?? []) as Array<{ name: string; title?: string }>;
  console.log(`\nAvailable tools (${tools.length}):`);
  for (const tool of tools) {
    console.log(`  - ${tool.name}${tool.title ? `: ${tool.title}` : ""}`);
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
