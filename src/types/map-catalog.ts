/** Injectable lexicon catalog for question/report map fallbacks (host or product layer). */
export type MapCatalog = {
  question_labels: readonly string[]
  report_types: readonly string[]
  question_patterns: Record<string, string[]>
  report_cues: Array<{ type: string; any?: string[]; all?: string[] }>
  lexicon_confidence: {
    question_hit: number
    question_miss: number
    report_hit: number
    report_miss: number
  }
}