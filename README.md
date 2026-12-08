# LinkedVelocity agent example

[![mcptry](https://mcptry.com/badge/com.linkedvelocity/linkedin-account-rental)](https://mcptry.com/servers/com.linkedvelocity/linkedin-account-rental)

Rent LinkedIn accounts from an AI agent — no website, no browser.

- **MCP endpoint:** `https://linkedvelocity.com/api/mcp` (Streamable HTTP)
- **Docs:** https://linkedvelocity.com/developer · **OpenAPI:** https://linkedvelocity.com/openapi.json
- `tools/list` and `match_accounts` work without a key. Renting, payments and access need one.

## Run it

```bash
node agent.mjs                          # list the best-matching accounts
LV_API_KEY=lvk_... node agent.mjs rent  # rent the top match, paying from your USDC wallet
```

## Get an API key (headless)

```bash
curl -X POST https://linkedvelocity.com/api/agent/signup -H "Content-Type: application/json" \
  -d '{"action":"send","email":"agent@yourco.com"}'
curl -X POST https://linkedvelocity.com/api/agent/signup -H "Content-Type: application/json" \
  -d '{"action":"verify","email":"agent@yourco.com","challenge":"...","code":"123456","fullName":"You","acceptTerms":true}'
```

## Use from Claude, Cursor or any MCP client

```json
{ "mcpServers": { "linkedvelocity": { "type": "http", "url": "https://linkedvelocity.com/api/mcp",
  "headers": { "Authorization": "Bearer lvk_..." } } } }
```

## The flow

1. `match_accounts` — requirements in (industry, location, connections, Sales Navigator, verified, age, max price), ranked accounts out.
2. `get_wallet_deposit_address` — fund with USDC on Base.
3. `post_rentals_checkout_usdc` — rent; pays from the wallet.
4. `post_rentals_id_access` — the access link.
5. `set_webhook` — signed status events (active, restricted, recovered, renewed, payment_failed, cancelled, expired, replaced).

By renting you accept the [rental terms](https://linkedvelocity.com/rental-terms).
