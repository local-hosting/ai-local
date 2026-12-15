#!/usr/bin/env sh
# Loopback NeuronDump web UI over ai-local/models GGUFs (same weights as compose).
set -eu

ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
MODELS_DIR="${LOCAL_AI_NEURONDUMP_MODELS_DIR:-$ROOT/models}"
HOST="${LOCAL_AI_NEURONDUMP_HOST:-127.0.0.1}"
PORT="${LOCAL_AI_NEURONDUMP_PORT:-8092}"
OPEN="${LOCAL_AI_NEURONDUMP_OPEN:-0}"

resolve_bin() {
  if [ -n "${LOCAL_AI_NEURONDUMP_BIN:-}" ] && [ -x "$LOCAL_AI_NEURONDUMP_BIN" ]; then
    printf '%s\n' "$LOCAL_AI_NEURONDUMP_BIN"
    return 0
  fi
  if [ -x "$ROOT/services/neurondump/bin/neurondump" ]; then
    printf '%s\n' "$ROOT/services/neurondump/bin/neurondump"
    return 0
  fi
  if command -v neurondump >/dev/null 2>&1; then
    command -v neurondump
    return 0
  fi
  return 1
}

# Cloud image mounts a single GGUF at LOCAL_AI_GGUF_PATH — also scan that directory.
extra_dir=""
if [ -n "${LOCAL_AI_GGUF_PATH:-}" ]; then
  gguf_parent="$(dirname -- "$LOCAL_AI_GGUF_PATH")"
  if [ -d "$gguf_parent" ] && [ "$gguf_parent" != "$MODELS_DIR" ]; then
    extra_dir="$gguf_parent"
  fi
fi

if ! BIN="$(resolve_bin)"; then
  echo "ai-local: neurondump not found. Run: sh scripts/install-neurondump.sh" >&2
  exit 1
fi

if [ ! -d "$MODELS_DIR" ] && [ -z "$extra_dir" ]; then
  echo "ai-local: models dir missing: $MODELS_DIR" >&2
  exit 1
fi

set -- "$BIN"
if [ -d "$MODELS_DIR" ]; then
  set -- "$@" --dir "$MODELS_DIR"
fi
if [ -n "$extra_dir" ]; then
  set -- "$@" --dir "$extra_dir"
fi
set -- "$@" web --host "$HOST" --port "$PORT"
if [ "$OPEN" = "1" ]; then
  set -- "$@" --open
fi

echo "ai-local: NeuronDump web on http://${HOST}:${PORT} (models=${MODELS_DIR}${extra_dir:+ + ${extra_dir}})"
echo "ai-local: copy the printed ?token= URL for API calls (x-neurondump-token)"
exec "$@"
