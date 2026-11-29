# CI

| Workflow | Role |
| --- | --- |
| [`ci.yml`](workflows/ci.yml) | Sibling `composer` / `airframe` / `airlink` + `yarn ci` |
| [`guard-main.yml`](workflows/guard-main.yml) | reject direct pushes to `main` |
| [`publish-packages.yml`](workflows/publish-packages.yml) | GitHub Packages on `v*` tags |

Do not push to `main`; open a PR instead. Toolchain: [`toolchain.json`](../toolchain.json) — `yarn verify:toolchain` (first step of `yarn ci`).