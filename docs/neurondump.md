# NeuronDump (GGUF inspect)

Optional loopback tool to look inside the same **composer GGUFs** under `models/` that llama-server uses. Complements compose/map; it does **not** replace llama.cpp or talk to `:8080`.

Upstream: [aymen94/NeuronDump](https://github.com/aymen94/NeuronDump) (MIT). Release builds include CLI, web UI, and **trace** (journey / generate / probes).

## Install

```bash
sh scripts/install-neurondump.sh
# binary → services/neurondump/bin/neurondump (gitignored)
```

Alternatives: `npm install -g neurondump`, or `cargo install neurondump --features trace`.

Pin a release: `LOCAL_AI_NEURONDUMP_VERSION=v0.1.5 sh scripts/install-neurondump.sh`.

## Use with this repo

Download at least one GGUF from [models/README.md](../models/README.md), then:

```bash
yarn neurondump:list
yarn neurondump:web          # http://127.0.0.1:8092 — copy ?token= from stdout
```

CLI against a file (path or id from `list`):

```bash
sh scripts/neurondump.sh inspect ./models/qwen3-0.6b-instruct-q4_k_m.gguf
sh scripts/neurondump.sh journey ./models/qwen3-0.6b-instruct-q4_k_m.gguf \
  --prompt "The capital of the province containing Montreal is"
```

All wrappers pass `--dir <repo>/models` (override with `LOCAL_AI_NEURONDUMP_MODELS_DIR`).

## Ports / env

| Variable | Default | Purpose |
|----------|---------|---------|
| `LOCAL_AI_START_NEURONDUMP` | `0` | `1` starts web UI from `boot.sh` (cloud/laptop) |
| `LOCAL_AI_NEURONDUMP_PORT` | `8092` | Web bind port |
| `LOCAL_AI_NEURONDUMP_HOST` | `127.0.0.1` | Web bind host |
| `LOCAL_AI_NEURONDUMP_OPEN` | `0` | `1` opens a browser |
| `LOCAL_AI_NEURONDUMP_BIN` | auto | Explicit binary path |
| `LOCAL_AI_NEURONDUMP_MODELS_DIR` | `<repo>/models` | GGUF scan dir (`/models` in the image) |
| `LOCAL_AI_NEURONDUMP_VERSION` | `latest` | Install script / image build release tag |

API calls need the session token printed at web startup (`x-neurondump-token` or `?token=`). See upstream [HTTP API](https://github.com/aymen94/NeuronDump/blob/main/docs/api.md).

## Cloud image

The reference `runtime/Dockerfile` **bakes the linux/amd64 binary** but leaves it **off**. Turn on:

```bash
docker run … -e LOCAL_AI_START_NEURONDUMP=1 -p 127.0.0.1:8092:8092 …
# or mesh env: LOCAL_AI_START_NEURONDUMP=1
```

Keep `LOCAL_AI_NEURONDUMP_HOST=127.0.0.1` and publish only to loopback (or private network). Copy the `?token=` line from container logs. `boot.sh` still starts the gateway if NeuronDump is missing (e.g. arm64 image builds skip the binary).

## Limits

- Trace runs on **CPU** and loads the full GGUF — prefer smaller composers (0.6B–2B) on 16 GB Macs / small cloud boxes.
- Qwen3 / Gemma2 are in the supported runtime set; MoE / some hybrids are inspect-only.
- Not wired into `GET /health` or the product gateway — optional developer sidecar.
- Upstream release binary is **amd64 Linux** only today (macOS local uses the Darwin build via `install-neurondump.sh`).
