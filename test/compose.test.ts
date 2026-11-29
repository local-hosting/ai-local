import { describe, expect, it } from 'vitest'
import { randomUUID } from 'node:crypto'
import { compose } from '../src/compose/compose.js'
import { minimalVocabFixture } from '../src/fixtures/minimal-vocab.js'
import type { EventSummary } from '../src/types/event-summary.js'
import { validateComposeOutput } from '../src/compose/validate-output.js'
import { rulesFallbackIntent } from '../src/compose/rules-fallback.js'
import { maybeRulesOnly } from '../src/wrap/maybe-rules-only.js'
import { readManifest } from '../src/manifest.js'

function smokeEvent(overrides: Partial<EventSummary> = {}): EventSummary {
  return {
    event_id: randomUUID(),
    event_ref: 'E_1',
    h3_cell: '88283472b3fffff',
    band: 3,
    trend: 'rising',
    sensors_agreeing: 3,
    started_utc: '2026-08-14T02:10:00Z',
    reports: [],
    candidate_action_ids: ['A_1', 'A_2', 'A_3', 'A_4'],
    candidate_place_ids: ['P_1', 'P_2'],
    candidate_resource_ids: ['R_1'],
    actors: ['PR_1', 'PR_2'],
    ...overrides,
  }
}

describe('compose', () => {
  it('rules fallback when llama unreachable', async () => {
    const event = smokeEvent()
    const intent = await compose(
      { vocab: minimalVocabFixture, event },
      { llamaBaseUrl: 'http://127.0.0.1:1', timeoutMs: 50 },
    )
    expect(intent.source).toBe('rules_fallback')
    for (const row of intent.per_actor) {
      for (const id of row.action_ids) {
        expect(event.candidate_action_ids).toContain(id)
      }
    }
  })

  it('pre-hook forces rules_fallback without llama', async () => {
    const event = smokeEvent({ sensors_agreeing: 0 })
    const early = maybeRulesOnly(minimalVocabFixture, event)
    expect(early?.source).toBe('rules_fallback')
  })

  it('validate rejects invalid action id', () => {
    const event = smokeEvent()
    const bad = validateComposeOutput(event, [
      {
        actor_id: 'PR_1',
        severity: 3,
        action_ids: ['A_INVENTED'],
      },
    ])
    expect(bad.ok).toBe(false)
  })

  it('malformed path uses rules fallback helper', () => {
    const event = smokeEvent()
    const intent = rulesFallbackIntent(minimalVocabFixture, event, { latency_ms: 1 })
    expect(intent.source).toBe('rules_fallback')
  })

})

describe('manifest', () => {
  it('exposes composer name and sha', () => {
    const doc = readManifest()
    expect(doc.chosen_composer).toBe('qwen3-0.6b-instruct')
    expect(doc.fallback_composer).toBe('qwen2.5-1.5b-instruct')
    const composer = doc.models.find((m) => m.name === doc.chosen_composer)
    expect(composer?.sha256).toBeTruthy()
    expect(composer?.filename).toBeTruthy()
  })
})