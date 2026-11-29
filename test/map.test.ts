import { describe, expect, it } from 'vitest'
import { mapQuestionLexicon } from '../src/map/lexicon-question.js'
import { mapReportLexicon } from '../src/map/lexicon-report.js'
import { QUESTION_LABELS, REPORT_TYPES } from '../src/types/map.js'
import catalog from '../src/map/map-catalog.json' with { type: 'json' }
import { minimalVocabFixture } from '../src/fixtures/minimal-vocab.js'

describe('map catalog (base lexicon)', () => {
  it('exports labels from default catalog', () => {
    expect(QUESTION_LABELS).toEqual(catalog.question_labels)
    expect(REPORT_TYPES).toEqual(catalog.report_types)
  })
})

describe('map question lexicon smoke', () => {
  it('labels Où puis-je aller? as where_to_go', () => {
    expect(mapQuestionLexicon('Où puis-je aller?', 'fr').label).toBe('where_to_go')
  })

  it('labels ¿Adónde puedo ir? as where_to_go', () => {
    expect(mapQuestionLexicon('¿Adónde puedo ir?', 'es').label).toBe('where_to_go')
  })
})

describe('map report lexicon smoke', () => {
  it('detects need_help', () => {
    const mapped = mapReportLexicon('I need help', 'en', minimalVocabFixture)
    expect(mapped.report_type).toBe('need_help')
  })
})