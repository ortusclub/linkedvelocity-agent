# LinkedVelocity Agent

Single-file MCP client for renting LinkedIn accounts. Minimal dependencies.

## Rules

- **Keep it single-file** — this is intentionally minimal.
- **Don't add npm dependencies** unless absolutely necessary.
- **LinkedIn rate limits apply** — don't increase request frequency.


## Scope Boundary — FIDO (Fog Investigation and Dispersal Operation) Manifest

This section defines what LinkedVelocity Agent owns and must NOT touch. It is used by FIDO (the cross-agent watchdog) to detect scope creep.

### Owns (in-scope)
- LinkedIn account rental MCP client
- Single-file MCP integration for LinkedIn account operations
- LinkedIn rate-limited request handling

### Does NOT own (out-of-scope — never add code for these)
- LinkedIn outreach campaigns (owned by Cobra)
- Email campaigns (owned by Paperclip)
- Phone/SMS/WhatsApp campaigns (owned by Anthropoid)
- Landing pages (owned by Huskey)
- Social media posting (owned by Bragation)
- CRM management (owned by lv-crm-agent)
- Support/email for LinkedVelocity (owned by lv-support-agent)

### Boundary rules
- Keep it single-file and minimal — intentional design constraint
- No npm dependencies unless absolutely necessary
- LinkedIn rate limits must be respected
- If a task touches campaign execution → redirect to the owning agent
