# @local-hosting/local-ai

**Repo:** [local-hosting/local-ai](https://github.com/local-hosting/local-ai)

**Local AI** (basic layer): constrained **compose** (llama.cpp) and **map** (GLiNER), TypeScript-first, loopback-only. No geo required.


Elevation and vocab are upstream; this service accepts **IDs-only** elevated payloads.

## Ports (loopback)

| Service | URL |
|---|---|
| Gateway | `http://127.0.0.1:8090` (`yarn start` or `yarn start:boot`) |
| llama-server | `http://127.0.0.1:8080` (started by `runtime/start-llama.sh`) |
| GLiNER sidecar | `http://127.0.0.1:8091` |

## Commands

From this repo (sibling **`composer/`** under `local-hosting/`):

```bash
yarn install
yarn typecheck && yarn test && yarn start
node services/gliner/app.py
yarn eval
```

See `docs/` for elevate wrap, wire trade, ratings, adapters, runtime boot, and [env.md](docs/env.md) (`LOCAL_AI_*` only).

Depends on **`@local-hosting/composer`** (languages + codecs used internally). Graph: `local-ai → composer → airframe`. Import codecs from `@local-hosting/composer` (or `@local-hosting/airframe`), not via this package’s barrel.
