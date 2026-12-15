# @local-hosting/ai-local

**Repo:** [local-hosting/ai-local](https://github.com/local-hosting/ai-local)

**Universal local AI base:** constrained **compose** (llama.cpp) and **map** (GLiNER), TypeScript-first, loopback-only. No geo, lockers, or app-specific runtimes — bring your own storage and product layer.


Elevation and vocab are upstream; this service accepts **IDs-only** elevated payloads.

## Client vs host

| Entry | Use |
|--------|-----|
| **`@local-hosting/ai-local`** or **`…/client`** | SDK: `compose`, `map`, `runGenerate`, wire/vocab/manifest, `loadUpstreamAiConfig` |
| **`@local-hosting/ai-local/host`** | Gateway: `createServer`, `startServer`, route handlers, auth |

Run the **host** with `yarn start` / `yarn start:boot`. Embed the **client** in any Node/TS app or call HTTP from any language.

**Third-party adoption:** [docs/adoption.md](docs/adoption.md) (tiers A/B/C) · [docs/http-api.md](docs/http-api.md) · [examples/](examples/)

## Ports (loopback)

| Service | URL |
|---|---|
| Gateway | `http://127.0.0.1:8090` (`yarn start` or `yarn start:boot`) |
| llama-server | `http://127.0.0.1:8080` (started by `runtime/start-llama.sh`) |
| GLiNER sidecar | `http://127.0.0.1:8091` |
| NeuronDump (optional) | `http://127.0.0.1:8092` (`yarn neurondump:web` or `LOCAL_AI_START_NEURONDUMP=1`) |

## Commands

From this repo (sibling **`composer/`** under `local-hosting/`):

```bash
yarn install
yarn typecheck && yarn test && yarn start
node services/gliner/app.py
yarn eval
# Optional GGUF inspect (same models/ weights):
sh scripts/install-neurondump.sh && yarn neurondump:web
```

See `docs/` for elevate, wire trade, [boundary.md](docs/boundary.md), runtime boot, [neurondump.md](docs/neurondump.md), and [env.md](docs/env.md) (`LOCAL_AI_*` only).

Depends on **`@local-hosting/composer`** (languages + codecs used internally). Graph: `ai-local → composer → airframe`. Import codecs from `@local-hosting/composer` (or `@local-hosting/airframe`), not via this package’s barrel.