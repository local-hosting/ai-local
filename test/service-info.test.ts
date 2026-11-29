import { describe, expect, it } from 'vitest'
import { serviceInfoBody } from '../src/api/service-info.js'

describe('serviceInfoBody', () => {
  it('reports service id and version', () => {
    const body = serviceInfoBody({
      serviceId: 'ai-local',
      version: '0.1.0',
      bootMode: 'full',
    })
    expect(body.ok).toBe(true)
    expect(body.service).toBe('ai-local')
    expect(body.version).toBe('0.1.0')
    expect(body.api_version).toBe('1')
    expect(body.boot_mode).toBe('full')
    expect(body.routes.map((r) => `${r.method} ${r.path}`)).toContain('POST /compose')
  })
})