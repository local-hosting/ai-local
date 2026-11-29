/**
 * Host / gateway: loopback HTTP server (`yarn start`), route handlers, auth.
 * Domain logic lives in `src/client/` and is wired here.
 */

export {
  loadConfig,
  loadUpstreamAiConfig,
  type BindHost,
  type ServiceConfig,
  type UpstreamAiConfig,
} from '../config.js'
export { readLocalAiEnv, readLocalAiEnvNumber } from '../runtime/read-env.js'
export {
  writeJson,
  readJsonBody,
  assertAllowedBindHost,
} from '../api/http.js'
export { buildHealthReport } from '../health.js'
export { serviceInfoBody } from '../api/service-info.js'
export {
  createServer,
  startServer,
  manifestVerificationErrors,
} from '../api/server.js'
export {
  handleLocalAiRoutes,
  createLocalAiRouteContext,
} from '../api/ai-local-routes.js'
export type { LocalAiRouteContext } from '../api/ai-local-routes.js'
export { isAuthorized } from '../api/auth.js'
export {
  AI_LOCAL_HTTP_API_VERSION,
  AI_LOCAL_HTTP_ROUTES,
  type AiLocalHttpRoute,
} from '../types/api-contract.js'