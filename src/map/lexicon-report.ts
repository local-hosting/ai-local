import catalog from './map-catalog.json' with { type: 'json' }
import type { ReportMapResult } from '../types/map.js'
import type { SupportedLanguage, Vocabulary } from '../types/vocabulary.js'
import type { MapCatalog } from '../types/map-catalog.js'
import { mapReportLexiconFromCatalog } from './lexicon-from-catalog.js'

const defaultCatalog = catalog as MapCatalog

export function mapReportLexicon(
  text: string,
  lang: SupportedLanguage,
  vocab: Vocabulary,
  mapCatalog: MapCatalog = defaultCatalog,
): ReportMapResult {
  return mapReportLexiconFromCatalog(mapCatalog, text, lang, vocab)
}