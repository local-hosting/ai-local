#!/usr/bin/env bash
# Run neurondump with ai-local/models on the scan path. Extra args pass through.
# Examples:
#   sh scripts/neurondump.sh list
#   sh scripts/neurondump.sh inspect ./models/qwen3-0.6b-instruct-q4_k_m.gguf
#   sh scripts/neurondump.sh journey ./models/….gguf --prompt "The capital of …"
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
MODELS_DIR="${LOCAL_AI_NEURONDUMP_MODELS_DIR:-$ROOT/models}"

resolve_bin() {
  if [[ -n "${LOCAL_AI_NEURONDUMP_BIN:-}" && -x "${LOCAL_AI_NEURONDUMP_BIN}" ]]; then
    echo "$LOCAL_AI_NEURONDUMP_BIN"
    return 0
  fi
  if [[ -x "$ROOT/services/neurondump/bin/neurondump" ]]; then
    echo "$ROOT/services/neurondump/bin/neurondump"
    return 0
  fi
  if command -v neurondump >/dev/null 2>&1; then
    command -v neurondump
    return 0
  fi
  return 1
}

if ! BIN="$(resolve_bin)"; then
  echo "neurondump: not installed. Run: sh scripts/install-neurondump.sh" >&2
  exit 1
fi

exec "$BIN" --dir "$MODELS_DIR" "$@"
