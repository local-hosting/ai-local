/**
 * Client / SDK: compose, map, generate, wire, vocab — use in apps and tests.
 * Loopback upstream via {@link loadUpstreamAiConfig} / {@link loadConfig}.
 * For the HTTP gateway, use `@local-hosting/ai-local/host`.
 */

export { compose } from '../compose/compose.js'
export {
  buildComposeMessages,
  estimateComposePromptTokens,
} from '../compose/prompt-metrics.js'
export { mapQuestion, mapReport } from '../map/gliner-client.js'
export { mapQuestionLexicon } from '../map/lexicon-question.js'
export { mapReportComposeFirst } from '../map/map-compose-first.js'
export { mapReportLexicon } from '../map/lexicon-report.js'
export { QUESTION_LABELS, REPORT_TYPES } from '../types/map.js'
export { SUPPORTED_LANGUAGES, type SupportedLanguage } from '../types/vocabulary.js'
export {
  mapQuestionLexiconFromCatalog,
  mapReportLexiconFromCatalog,
} from '../map/lexicon-from-catalog.js'
export type { MapCatalog } from '../types/map-catalog.js'
export {
  getSessionVocab,
  registerSessionVocab,
  resolveSessionVocab,
  type SessionVocabInput,
} from '../vocab/session-vocab.js'
export {
  vocabularySchema,
  eventSummarySchema,
  composeRequestSchema,
} from '../vocab/schemas.js'
export {
  vocabularyToSymbolTable,
  vocabularyToVocabSnapshot,
  vocabularyToVocabStore,
  vocabularyTip,
  resolveCodeById,
  resolveIdByCode,
} from '../vocab/symbol-table.js'
export {
  readManifest,
  verifyManifestFiles,
  resolveComposer,
  listComposerModels,
  composerGgufPath,
  composerLlamaAlias,
  modelsDirectory,
  manifestFilePath,
  loadActiveComposerFromManifest,
  loadMapperFromManifest,
} from '../manifest.js'
export {
  encodeIntentFrame,
  decodeIntentFrame,
  parsePackDelta,
  formatPackDelta,
} from '../wire/encode-decode.js'
export {
  ratingItemToPackDelta,
  intentItemToPackDelta,
  intentItemToWire,
  communityPackItemToPackDelta,
} from '../wire/pack-delta.js'
export {
  createCommunityPackView,
  applyPackDeltaToView,
} from '../wire/apply-delta-view.js'
export { elevateForCompose } from '../wrap/elevate-for-compose.js'
export {
  buildCommunityAiVocabItem,
  buildCommunityComposeIntentItem,
  buildCommunityComposeRatingItem,
  toCommunityPackWrite,
} from '../wrap/community-pack-items.js'
export {
  loadConfig,
  loadUpstreamAiConfig,
  type BindHost,
  type ServiceConfig,
  type UpstreamAiConfig,
} from '../config.js'
export { readLocalAiEnv, readLocalAiEnvNumber } from '../runtime/read-env.js'
export { buildHealthReport } from '../health.js'
export { runGenerate, buildGenerateMessages } from '../generate/generate.js'
export { generateRequestSchema } from '../generate/schemas.js'
export {
  AI_LOCAL_HTTP_API_VERSION,
  AI_LOCAL_HTTP_ROUTES,
  type AiLocalHttpRoute,
} from '../types/api-contract.js'
export type * from '../types/index.js'