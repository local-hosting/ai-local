import catalog from './map-catalog.json' with { type: 'json' }
import type { QuestionMapResult } from '../types/map.js'
import type { SupportedLanguage } from '../types/vocabulary.js'
import type { MapCatalog } from '../types/map-catalog.js'
import { mapQuestionLexiconFromCatalog } from './lexicon-from-catalog.js'

const defaultCatalog = catalog as MapCatalog

export function mapQuestionLexicon(
  text: string,
  lang: SupportedLanguage,
  mapCatalog: MapCatalog = defaultCatalog,
): QuestionMapResult {
  return mapQuestionLexiconFromCatalog(mapCatalog, text, lang)
}