# @local-hosting/ai-local

**Repo:** [local-hosting/ai-local](https://github.com/local-hosting/ai-local)

**Local AI** (basic layer): constrained **compose** (llama.cpp) and **map** (GLiNER), TypeScript-first, loopback-only. Vendor-neutral local AI — consume via npm or loopback HTTP; domain apps build on top. See [adoption.md](docs/adoption.md).

**Elevation:** vocab and event summaries are produced upstream; this service accepts **IDs-only** elevated payloads. See [elevate.md](docs/elevate.md).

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
```

## Docs

| Doc | Topic |
| --- | --- |
| [adoption.md](docs/adoption.md) | HTTP / SDK / host tiers |
| [http-api.md](docs/http-api.md) | Loopback routes |
| [env.md](docs/env.md) | `LOCAL_AI_*` |
| [elevate.md](docs/elevate.md) | IDs-only compose gate |
| [compose-models.md](docs/compose-models.md) | `models/MANIFEST.json` |
| [wire-trade.md](docs/wire-trade.md) | Fat vs thin pipe |
| [runtime.md](docs/runtime.md) | Boot / llama / GLiNER |
| [boundary.md](docs/boundary.md) | In scope vs consumer repos |

Depends on **`@local-hosting/composer`** (languages + codecs used internally). Graph: `your-app → ai-local → composer → airframe`. Import codecs from `@local-hosting/composer` or **`@local-hosting/airframe`**, not via this package’s barrel.
