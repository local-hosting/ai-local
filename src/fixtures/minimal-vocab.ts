import { SUPPORTED_LANGUAGES, type Vocabulary } from '../types/vocabulary.js'

/** Minimal vocab for ai-local unit tests (not product-shaped). */
export const minimalVocabFixture: Vocabulary = {
  vocab_version: '0.0.1-minimal',
  languages: [...SUPPORTED_LANGUAGES],
  events: [
    {
      id: 'E_1',
      code: 1,
      labels: { en: 'Situation one' },
    },
  ],
  actions: [
    { id: 'A_1', code: 10, events: ['E_1'], labels: { en: 'Action one' } },
    { id: 'A_2', code: 11, events: ['E_1'], labels: { en: 'Action two' } },
    { id: 'A_3', code: 12, events: ['E_1'], labels: { en: 'Action three' } },
    { id: 'A_4', code: 13, events: ['E_1'], labels: { en: 'Action four' } },
  ],
  places: [
    {
      id: 'P_1',
      code: 20,
      type: 'place',
      h3: '88283472b3fffff',
      labels: { en: 'Place one' },
    },
    {
      id: 'P_2',
      code: 21,
      type: 'place',
      h3: '88283472b5fffff',
      labels: { en: 'Place two' },
    },
  ],
  resources: [
    {
      id: 'R_1',
      code: 30,
      place_id: 'P_1',
      labels: { en: 'Resource one' },
    },
  ],
  actors: [
    { id: 'PR_1', code: 40, labels: { en: 'Actor one' } },
    { id: 'PR_2', code: 41, labels: { en: 'Actor two' } },
  ],
  defaults: {
    E_1: {
      '2': ['A_2'],
      '3': ['A_1', 'A_2'],
      '4': ['A_1', 'A_4'],
    },
  },
}