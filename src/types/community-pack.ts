import type { ComposeIntent } from './compose.js'
import type { CommunityRating } from './ratings.js'
import type { Vocabulary } from './vocabulary.js'

/**
 * Portable community pack rows for fat sync (USB, mesh, your store).
 * Opaque peer_id + pack_id — ai-local does not model lockers or app storage.
 */
export type CommunityPackItemKind =
  | 'community_ai_vocab'
  | 'community_compose_intent'
  | 'community_compose_rating'

export type CommunityPackRef = {
  /** Host-defined sync peer (URI/DID/string); storage is outside ai-local. */
  peer_id: string
  /** Pack namespace on that peer (e.g. `community-ai`, `community-compose`). */
  pack_id: string
}

export type CommunityAiVocabItem = CommunityPackRef & {
  version: 1
  item_kind: 'community_ai_vocab'
  item_id: string
  vocab: Vocabulary
}

export type CommunityComposeIntentItem = CommunityPackRef & {
  version: 1
  item_kind: 'community_compose_intent'
  item_id: string
  intent: ComposeIntent
}

export type CommunityComposeRatingItem = CommunityPackRef & {
  version: 1
  item_kind: 'community_compose_rating'
  item_id: string
} & CommunityRating

export type CommunityPackItem =
  | CommunityAiVocabItem
  | CommunityComposeIntentItem
  | CommunityComposeRatingItem

/** Fat-pipe write intent — host binds storage and appends; this package does not write packs. */
export type CommunityPackWrite = {
  peer_id: string
  pack_id: string
  item: CommunityPackItem
}
