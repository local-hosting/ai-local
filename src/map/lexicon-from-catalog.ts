import type { MapCatalog } from '../types/map-catalog.js'
import type { QuestionMapResult, ReportMapResult, ReportType } from '../types/map.js'
import type { SupportedLanguage, Vocabulary } from '../types/vocabulary.js'

const REPORT_CONFIDENCE_FLOOR = 0.5

function compileQuestionPatterns(
  catalog: MapCatalog,
): Record<string, RegExp[]> {
  const patterns: Record<string, RegExp[]> = {}
  for (const label of catalog.question_labels) {
    if (label === 'other') continue
    const sources = catalog.question_patterns[label] ?? []
    patterns[label] = sources.map((source) =>
      new RegExp(source, /[A-Za-z]/.test(source) ? 'i' : undefined),
    )
  }
  return patterns
}

export function mapQuestionLexiconFromCatalog(
  catalog: MapCatalog,
  text: string,
  _lang: SupportedLanguage,
): QuestionMapResult {
  const trimmed = text.trim()
  const hit = catalog.lexicon_confidence.question_hit
  const miss = catalog.lexicon_confidence.question_miss
  const patterns = compileQuestionPatterns(catalog)
  for (const label of catalog.question_labels) {
    if (label === 'other') continue
    for (const re of patterns[label] ?? []) {
      if (re.test(trimmed)) {
        return { label: label as QuestionMapResult['label'], confidence: hit }
      }
    }
  }
  return { label: 'other', confidence: miss }
}

function placeMatch(text: string, vocab: Vocabulary): string | null {
  const textL = text.toLowerCase()
  for (const place of vocab.places) {
    for (const label of Object.values(place.labels)) {
      if (label && textL.includes(label.toLowerCase())) return place.id
    }
  }
  return null
}

function eventMatch(text: string, vocab: Vocabulary): string | null {
  const textL = text.toLowerCase()
  for (const event of vocab.events) {
    for (const label of Object.values(event.labels)) {
      if (label && textL.includes(label.toLowerCase())) return event.id
    }
  }
  return null
}

export function mapReportLexiconFromCatalog(
  catalog: MapCatalog,
  text: string,
  _lang: SupportedLanguage,
  vocab: Vocabulary,
): ReportMapResult {
  const textL = text.toLowerCase()
  let reportType: ReportType = 'other'
  for (const cue of catalog.report_cues) {
    const type = cue.type as ReportType
    if (cue.all) {
      if (cue.all.every((token) => textL.includes(token.toLowerCase()))) {
        reportType = type
        break
      }
    } else if (cue.any?.some((token) => textL.includes(token.toLowerCase()))) {
      reportType = type
      break
    }
  }

  const confidence =
    reportType !== 'other'
      ? catalog.lexicon_confidence.report_hit
      : catalog.lexicon_confidence.report_miss

  let finalType = reportType
  if (confidence < REPORT_CONFIDENCE_FLOOR && finalType !== 'other') {
    finalType = 'other'
  }

  return {
    report_type: finalType,
    event_ref: eventMatch(text, vocab),
    place_id: placeMatch(text, vocab),
    confidence,
  }
}