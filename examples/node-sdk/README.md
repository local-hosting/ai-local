# Tier B — Node SDK (GitHub Packages only)

Template for third-party apps — install published packages (or `foothold install` with siblings).

## Registry auth

```ini
# .npmrc (project or user)
@local-hosting:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

## package.json (snippet)

```json
{
  "type": "module",
  "dependencies": {
    "@local-hosting/ai-local": "^0.1.0"
  }
}
```

Install with Yarn 4+ at your app root (`yarn install`).

## Usage

```ts
import {
  AI_LOCAL_HTTP_API_VERSION,
  loadUpstreamAiConfig,
  mapQuestionLexicon,
} from '@local-hosting/ai-local'

const upstream = loadUpstreamAiConfig()
console.log('http api', AI_LOCAL_HTTP_API_VERSION)

// Lexicon path (no GLiNER):
const mapped = mapQuestionLexicon('We need sandbags by morning', 'en')
```

For wire/codecs, add **`@local-hosting/composer`** and **`@local-hosting/airframe`** directly — see [../../docs/adoption.md](../../docs/adoption.md).

To expose HTTP from your process, use **`@local-hosting/ai-local/host`** (tier C).