/**
 * Public HTTP contract for tier-A adopters (language-agnostic).
 * Bump `AI_LOCAL_HTTP_API_VERSION` when request/response shapes break.
 */

export const AI_LOCAL_HTTP_API_VERSION = '1' as const

export const AI_LOCAL_HTTP_ROUTES = [
  { method: 'GET', path: '/', description: 'Service metadata (JSON)' },
  { method: 'GET', path: '/health', description: 'Upstream + manifest health' },
  { method: 'POST', path: '/generate', description: 'Open-ended llama generate' },
  { method: 'POST', path: '/compose', description: 'Constrained compose → intent' },
  { method: 'POST', path: '/map/question', description: 'Question label map' },
  { method: 'POST', path: '/map/report', description: 'Report map (vocab-backed)' },
  { method: 'POST', path: '/vocab/session', description: 'Register session vocabulary' },
] as const

export type AiLocalHttpRoute = (typeof AI_LOCAL_HTTP_ROUTES)[number]