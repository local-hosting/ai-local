# Compose models (`models/MANIFEST.json`)

GGUF files live under `models/` (gitignored). **MANIFEST.json** is the single source of truth for boot, `yarn resolve:composer`, and runtime alias mapping.

| Field | Role |
| --- | --- |
| `chosen_composer` | Default composer when `LOCAL_AI_COMPOSE_MODEL` is unset |
| `fallback_composer` | Documented swap target (not auto-loaded) |
| `models[].status` | `active` / `candidate` — promote after download + `sha256` check |

**Pin at runtime (no MANIFEST edit):**

```bash
export LOCAL_AI_COMPOSE_MODEL=qwen2.5-1.5b-instruct
yarn resolve:composer --field path
```

Download URLs and filenames: [models/README.md](../models/README.md).

Live GGUF benchmarking across corpora is not shipped in this repo yet — see [OPEN_ITEMS.md](./OPEN_ITEMS.md). Message corpora for regression live in `@local-hosting/composer` (`messages/`); product-shaped eval harnesses belong in your app ([boundary.md](./boundary.md)).