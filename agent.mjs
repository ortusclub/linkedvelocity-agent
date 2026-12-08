// Minimal LinkedVelocity agent: find matching LinkedIn accounts over MCP, then (optionally) rent.
// Node 18+. No dependencies. Usage:
//   node agent.mjs                       # match only (no key needed)
//   LV_API_KEY=lvk_... node agent.mjs rent   # also rent the best match from your USDC wallet
const URL_ = "https://linkedvelocity.com/api/mcp";
const key = process.env.LV_API_KEY;
let id = 0;
async function rpc(method, params) {
  const res = await fetch(URL_, { method: "POST", headers: { "content-type": "application/json", ...(key ? { authorization: `Bearer ${key}` } : {}) },
    body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }) });
  const body = await res.json();
  if (body.error) throw new Error(body.error.message);
  return body.result;
}
const call = async (name, args = {}) => JSON.parse((await rpc("tools/call", { name, arguments: args })).content[0].text);

await rpc("initialize", { protocolVersion: "2025-03-26", capabilities: {}, clientInfo: { name: "lv-example", version: "1.0.0" } });
const match = await call("match_accounts", { count: 3, location: "United States", minConnections: 200 });
console.log(`${match.totalMatching} matching accounts; top ${match.accounts.length}:`);
for (const a of match.accounts) console.log(`- ${a.id}  ${a.connectionCount} connections  ${a.location}  $${a.monthlyPrice}/mo`);

if (process.argv[2] === "rent" && key && match.accounts[0]) {
  const { response: wallet } = await call("get_wallet_balance");
  console.log("wallet balance:", wallet.balance);
  const order = await call("post_rentals_checkout_usdc", { body: { accountIds: [match.accounts[0].id], autoRenew: false } });
  console.log("order:", order.status, order.response);
}
