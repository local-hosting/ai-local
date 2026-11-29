# Tier A — HTTP client (no monorepo)

Run a gateway (host) elsewhere, then call it from any language.

## Start host

From an **ai-local** checkout with models configured:

```bash
yarn start
# or: docker run … (see runtime/Dockerfile)
```

## Probe contract

```bash
curl -sS http://127.0.0.1:8090/ | jq .
# Expect api_version "1" and routes[]
```

```bash
curl -sS http://127.0.0.1:8090/health | jq .
```

## Map question (GLiNER must be up)

```bash
curl -sS -X POST http://127.0.0.1:8090/map/question \
  -H 'content-type: application/json' \
  -d '{"text":"Is the north clinic still open?","lang":"en"}'
```

See [../../docs/http-api.md](../../docs/http-api.md) and [../../docs/adoption.md](../../docs/adoption.md).