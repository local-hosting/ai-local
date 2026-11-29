import {
  AI_LOCAL_HTTP_API_VERSION,
  AI_LOCAL_HTTP_ROUTES,
} from '../types/api-contract.js'

export type ServiceInfoBody = {
  ok: true
  service: string
  version: string
  api_version: typeof AI_LOCAL_HTTP_API_VERSION
  routes: Array<{ method: string; path: string }>
  boot_mode?: string
}

export function serviceInfoBody(input: {
  serviceId: string
  version: string
  bootMode?: string
}): ServiceInfoBody {
  return {
    ok: true,
    service: input.serviceId,
    version: input.version,
    api_version: AI_LOCAL_HTTP_API_VERSION,
    routes: AI_LOCAL_HTTP_ROUTES.map((r) => ({ method: r.method, path: r.path })),
    ...(input.bootMode ? { boot_mode: input.bootMode } : {}),
  }
}