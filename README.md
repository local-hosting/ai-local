# @local-hosting/ai-local

**Repo:** [local-hosting/ai-local](https://github.com/local-hosting/ai-local)

**Local AI** (basic layer): constrained **compose** (llama.cpp) and **map** (GLiNER), TypeScript-first, loopback-only. No geo required.

For place-grounded offline spatial pipelines, use **`@local-hosting/stack-runtime`**, which depends on this package.

Elevation and vocab are upstream; this service accepts **IDs-only** elevated payloads.

## Ports (loopback)

| Service | URL |
|---|---|
| Gateway | `http://127.0.0.1:8090` (`yarn start` or `yarn start:boot`) |
| llama-server | `http://127.0.0.1:8080` (started by `runtime/start-llama.sh`) |
| GLiNER sidecar | `http://127.0.0.1:8091` |

## Commands

From this repo (Yarn 4 via `yarnPath` in `.yarnrc.yml` — `gh auth login` or `NODE_AUTH_TOKEN` for GitHub Packages):

```bash
yarn install
yarn ci
yarn start
```

Or individual scripts:

```bash
yarn typecheck && yarn test && yarn start
node services/gliner/app.py
yarn eval
```

See `docs/` for elevate wrap, wire trade, ratings, adapters, runtime boot, and [env.md](docs/env.md) (`LOCAL_AI_*` only).

Depends on **`@local-hosting/composer`** (languages + codecs used internally). Graph: `stack-runtime → ai-local → composer → frames`. Import codecs from `@local-hosting/composer` (or `@local-hosting/frames`), not via this package’s barrel.
