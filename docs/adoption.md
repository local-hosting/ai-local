# Adopting the local-hosting base layer

**Universal local AI base** — any on-device or loopback project can use this without adopting a specific product stack, geo, lockers, or ledger runtimes. Place-grounded or hyperlocal products **outside this org** build on tiers below; see [boundary.md](./boundary.md).

| In scope | Out of scope (your app or another package) |
|----------|-----------------------------------------------|
| Constrained compose + entity map (IDs-only elevate) | Domain apps, maps, CRM, product-specific layers |
| Loopback HTTP gateway + optional in-process SDK | Remote auth, multi-tenant cloud routing |
| Vocab, manifest, optional **community pack** row shapes (`peer_id` + `pack_id`) | Pack storage, sync transport, ledger runtimes |
| Wire/delta **validation** helpers | Merging packs into your store |

Three tiers — pick one; mix tiers in the same product (e.g. HTTP from Swift, SDK in Node).

## Tier A — HTTP only (any language)

Run **`@local-hosting/ai-local` host** (Docker, `yarn start`, or your orchestrator) and call loopback HTTP.

- Contract: [http-api.md](./http-api.md) · `api_version` on `GET /`
- Env: [`env.md`](./env.md) (`LOCAL_AI_*`)
- No Yarn portal, no composer import required in your app

## Tier B — Node / TypeScript SDK (client)

Install from GitHub Packages (not sibling `portal:`):

```bash
# ~/.npmrc
@local-hosting:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_TOKEN
```

```bash
yarn add @local-hosting/ai-local@^0.1.0
```

```ts
import { compose, loadUpstreamAiConfig, AI_LOCAL_HTTP_API_VERSION } from '@local-hosting/ai-local'
// or explicitly: '@local-hosting/ai-local/client'
```

Use when you embed compose/map/generate in-process and point at your own llama/GLiNER URLs (`loadUpstreamAiConfig`).

## Tier C — Full gateway (host)

Same registry install, host entry:

```ts
import { createServer, loadConfig } from '@local-hosting/ai-local/host'

const server = createServer(loadConfig())
server.listen(loadConfig().port, loadConfig().bindHost)
```

Or `yarn start` in the **ai-local** repo checkout.

## Minimal stack (related packages)

| Goal | Packages | Notes |
|------|-----------|--------|
| Neural compose + map only | `@local-hosting/ai-local` (client or HTTP) | Depends on **composer** at build/publish time |
| CompactFrame codecs / wire | `@local-hosting/composer`, `@local-hosting/airframe` | Import airframe directly for codecs; not via ai-local barrel |
| Link planning on wire | `@local-hosting/airframe/link` + `@local-hosting/airlink` | Optional peer |
| Queue / egress | `@local-hosting/spool` | Separate product |

**Graph:** `your-app → ai-local → composer → airframe` (geo layers add their own repo on top).

## Examples

- [`examples/node-http`](../examples/node-http) — curl + fetch against a running gateway
- [`examples/node-sdk`](../examples/node-sdk) — client imports from the registry (no monorepo portals)

## Versioning

- **Package semver** — `@local-hosting/ai-local` release tag (`v*`).
- **HTTP `api_version`** — bump when route bodies change; check `GET /` before relying on shapes.