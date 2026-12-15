#!/usr/bin/env bash
# Download NeuronDump release binary into services/neurondump/bin/ (gitignored).
# Includes CLI + web + trace (journey / generate / probes).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BIN_DIR="$ROOT/services/neurondump/bin"
VERSION="${LOCAL_AI_NEURONDUMP_VERSION:-latest}"
BASE="https://github.com/aymen94/NeuronDump/releases"

os="$(uname -s)"
arch="$(uname -m)"
case "$os:$arch" in
  Darwin:arm64|Darwin:aarch64) asset="neurondump-aarch64-apple-darwin.tar.gz" ;;
  Darwin:x86_64) asset="neurondump-x86_64-apple-darwin.tar.gz" ;;
  Linux:x86_64|Linux:amd64) asset="neurondump-x86_64-unknown-linux-gnu.tar.gz" ;;
  *)
    echo "install-neurondump: unsupported platform ${os}/${arch}" >&2
    echo "  Use: cargo install neurondump --features trace" >&2
    echo "  Or:  npm install -g neurondump" >&2
    exit 1
    ;;
esac

if [ "$VERSION" = "latest" ]; then
  url="${BASE}/latest/download/${asset}"
  sha_url="${url}.sha256"
else
  url="${BASE}/download/${VERSION}/${asset}"
  sha_url="${url}.sha256"
fi

tmpdir="$(mktemp -d)"
cleanup() { rm -rf "$tmpdir"; }
trap cleanup EXIT

echo "install-neurondump: fetching ${asset} (${VERSION})"
curl -fsSL "$url" -o "$tmpdir/$asset"
curl -fsSL "$sha_url" -o "$tmpdir/$asset.sha256"

(
  cd "$tmpdir"
  if command -v shasum >/dev/null 2>&1; then
    shasum -a 256 -c "$asset.sha256"
  else
    sha256sum -c "$asset.sha256"
  fi
  tar xzf "$asset"
)

mkdir -p "$BIN_DIR"
# Archive layout: neurondump-<triple>/neurondump
src="$(find "$tmpdir" -type f -name neurondump | head -1)"
if [ -z "$src" ]; then
  echo "install-neurondump: neurondump binary missing from archive" >&2
  exit 1
fi
install -m 755 "$src" "$BIN_DIR/neurondump"
if [ "$(uname -s)" = "Darwin" ]; then
  xattr -d com.apple.quarantine "$BIN_DIR/neurondump" 2>/dev/null || true
fi

echo "install-neurondump: installed $BIN_DIR/neurondump"
"$BIN_DIR/neurondump" --version 2>/dev/null || "$BIN_DIR/neurondump" -V 2>/dev/null || true
echo "Next: yarn neurondump:list  # or yarn neurondump:web"
