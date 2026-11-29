import { afterEach, describe, expect, it } from 'vitest'
import type { Server } from 'node:http'
import { AI_LOCAL_HTTP_API_VERSION } from '../../src/types/api-contract.js'
import { createServer } from '../../src/api/server.js'
import type { ServiceConfig } from '../../src/config.js'

function testServiceConfig(port: number): ServiceConfig {
  return {
    bindHost: '127.0.0.1',
    port,
    serviceId: 'ai-local',
    serviceVersion: '0.0.0-test',
    llamaBaseUrl: 'http://127.0.0.1:1',
    glinerBaseUrl: 'http://127.0.0.1:1',
    composeTimeoutMs: 500,
    mapTimeoutMs: 500,
    generateTimeoutMs: 500,
    defaultModel: 'test-model',
    bootMode: 'test',
  }
}

async function listen(server: Server): Promise<number> {
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject)
    server.listen(0, '127.0.0.1', () => resolve())
  })
  const addr = server.address()
  if (!addr || typeof addr === 'string') {
    throw new Error('expected tcp address')
  }
  return addr.port
}

async function close(server: Server): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()))
  })
}

describe('ai-local HTTP contract', () => {
  let server: Server | null = null

  afterEach(async () => {
    if (server) {
      await close(server)
      server = null
    }
  })

  it('GET / returns service metadata and api_version', async () => {
    server = createServer(testServiceConfig(0), [])
    const port = await listen(server)
    const res = await fetch(`http://127.0.0.1:${port}/`)
    expect(res.status).toBe(200)
    const body = (await res.json()) as {
      ok: boolean
      service: string
      api_version: string
      routes: Array<{ method: string; path: string }>
    }
    expect(body.ok).toBe(true)
    expect(body.service).toBe('ai-local')
    expect(body.api_version).toBe(AI_LOCAL_HTTP_API_VERSION)
    expect(body.routes.some((r) => r.path === '/compose' && r.method === 'POST')).toBe(true)
  })

  it('GET /health returns report fields', async () => {
    server = createServer(testServiceConfig(0), [])
    const port = await listen(server)
    const res = await fetch(`http://127.0.0.1:${port}/health`)
    expect([200, 503]).toContain(res.status)
    const body = (await res.json()) as Record<string, unknown>
    expect(body).toHaveProperty('llama_reachable')
    expect(body).toHaveProperty('gliner_reachable')
    expect(body).toHaveProperty('rss_mb')
  })

  it('unknown route returns 404 JSON', async () => {
    server = createServer(testServiceConfig(0), [])
    const port = await listen(server)
    const res = await fetch(`http://127.0.0.1:${port}/nope`, { method: 'POST' })
    expect(res.status).toBe(404)
    const body = (await res.json()) as { error: string }
    expect(body.error).toBe('not found')
  })

  it('POST /compose without vocab returns 400', async () => {
    server = createServer(testServiceConfig(0), [])
    const port = await listen(server)
    const res = await fetch(`http://127.0.0.1:${port}/compose`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        event: { event_id: 'e1', question_label: 'status', actions: [] },
      }),
    })
    expect(res.status).toBe(400)
  })
})