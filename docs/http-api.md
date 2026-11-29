# HTTP API (`api_version` 1)

Base URL: `http://127.0.0.1:8090` by default (`LOCAL_AI_PORT`).

Auth: optional `LOCAL_AI_API_KEY` — send header `Authorization: Bearer <key>` when set.

## `GET /`

Service metadata (always JSON).

```json
{
  "ok": true,
  "service": "ai-local",
  "version": "0.1.0",
  "api_version": "1",
  "routes": [{ "method": "GET", "path": "/" }, "..."],
  "boot_mode": "full"
}
```

## `GET /health`

Upstream probes + manifest hints. Status **200** when `llama_reachable`, else **503**.

Fields include: `llama_reachable`, `gliner_reachable`, `composer_model`, `mapper_model`, `vocab_version`, `rss_mb`, `manifest_verification_errors` (when present).

## `POST /generate`

Body: see `generateRequestSchema` in client package. Proxies to llama chat.

## `POST /compose`

Body: `composeRequestSchema` — requires session `vocab` or prior `POST /vocab/session`.

## `POST /vocab/session`

Body: `{ "vocab": <Vocabulary> }` → `{ "vocab_tip", "vocab_version" }`.

## `POST /map/question`

Body: `{ "text": string, "lang": SupportedLanguage }`.

## `POST /map/report`

Body: `{ "text", "lang", "vocab" | "vocab_tip" }`.

## Errors

| Status | Meaning |
|--------|---------|
| 400 | Validation / missing vocab |
| 401 | Missing API key |
| 404 | Unknown path |
| 500 | Upstream or internal failure |

Canonical route list is exported as `AI_LOCAL_HTTP_ROUTES` from `@local-hosting/ai-local` (client).