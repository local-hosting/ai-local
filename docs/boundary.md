# Package boundary

| Package | Audience |
|---------|----------|
| **`@local-hosting/ai-local`** | Any local / loopback AI app — generate, map, compose library, HTTP gateway |
| **Downstream product layers** (outside **local-hosting**) | Place-grounded chat, domain UI, commercial SKUs — consume this package via npm or HTTP |
| **`@local-hosting/composer`** | Vocab + message corpora + codecs |

Product-shaped lexicon (full resilience patterns), demo vocab, and corpus eval belong in **consumer repos**. This repo ships a **minimal default catalog** and **`mapQuestionLexiconFromCatalog`** for custom catalogs.

See [adoption.md](./adoption.md).