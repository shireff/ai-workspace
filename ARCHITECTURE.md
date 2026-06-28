# Architecture

> AI Workspace — System Design Reference

---

## System Overview

```
┌─────────────────────────────────────────────────────┐
│                  Source of Truth                     │
│                   package/brain/                     │
│                                                      │
│  core/   frontend/   json/   review/   thinking/     │
│  (4)       (10)      (3)       (3)        (3)        │
│                  backend/ (future)                   │
└──────────────────────┬──────────────────────────────┘
                       │
                       │  npm run all
                       │
           ┌───────────▼────────────┐
           │    Build Pipeline       │
           │   package/generators/  │
           │                        │
           │  config.cjs  ←──────── │── sections[]
           │  utils.cjs   ←──────── │── walk, read, write, copyDir
           │                        │
           │  build-clean     ──┐   │
           │  build-brain     ──┤   │
           │  build-manifest  ──┤   │
           │  build-kiro      ──┤   │
           │  build-antigravity─┤   │
           │  build-copilot   ──┤   │
           │  build-installers ─┤   │
           │  build-readme    ──┘   │
           └───────────┬────────────┘
                       │
           ┌───────────▼────────────┐
           │     dist/  (gitignored) │
           │                        │
           │  brain.md              │
           │  manifest.json         │
           │  README.md             │
           │  kiro/                 │
           │  antigravity/          │
           │  copilot/              │
           │  install/              │
           └───────────┬────────────┘
                       │
           ┌───────────▼────────────┐
           │   Install Scripts       │
           │   package/install/     │
           │                        │
           │  install.bat           │
           │  install-kiro.bat      │
           │  install-antigravity   │
           │  sync.bat              │
           │  update.bat            │
           │  backup.bat            │
           └───┬───────────┬────────┘
               │           │
    ┌──────────▼──┐   ┌────▼──────────────┐
    │    Kiro AI  │   │  Antigravity AI   │
    │  ~/.kiro/   │   │  ~/.agents/brain/ │
    │  steering/  │   │                  │
    └─────────────┘   └───────────────────┘

GitHub Copilot reads:
  .github/copilot-instructions.md
  (generated to dist/copilot/.github/)
```

---

## Generator Dependency Graph

```
build-release.cjs
  └─ execSync → npm run clean
  └─ execSync → npm run brain
  └─ execSync → npm run manifest
  └─ execSync → npm run kiro
  └─ execSync → npm run antigravity
  └─ execSync → npm run copilot
  └─ execSync → npm run installers
  └─ execSync → npm run readme

build-brain.cjs ──────┐
build-manifest.cjs ───┤
build-kiro.cjs ───────┤──→ config.cjs → { root, brainRoot, distRoot, sections[] }
build-antigravity.cjs ┤                        │
build-copilot.cjs ────┤                        ▼
build-readme.cjs ─────┘         utils.cjs → { walk, read, write, copyDir,
                                               getBrainFiles }
build-clean.cjs ──────→ config.cjs (distRoot only)
build-installers.cjs ─→ config.cjs (root, distRoot)
```

---

## Data Flow — Single Brain File

```
brain/frontend/react.md
        │
        │  getBrainFiles()
        │
        ├─→ build-brain.cjs
        │       └─→ dist/brain.md
        │               (# FILE : frontend/react.md  ← content)
        │
        ├─→ build-manifest.cjs
        │       └─→ dist/manifest.json
        │               ({ section: "frontend", file: "react.md", path: "frontend/react.md" })
        │
        ├─→ build-kiro.cjs
        │       └─→ dist/kiro/frontend/react.md
        │
        ├─→ build-antigravity.cjs
        │       └─→ dist/antigravity/frontend/react.md
        │
        └─→ build-copilot.cjs
                └─→ dist/copilot/.github/copilot-instructions.md
                        (## frontend/react  ← content)
```

---

## Kiro vs Antigravity — Difference

| Aspect | Kiro | Antigravity |
|---|---|---|
| Format | Per-section folders | Full mirror of brain/ |
| Coverage | `config.sections[]` only | Everything in brain/ |
| Install path | `~/.kiro/steering/` | `~/.agents/brain/` |
| How loaded | Kiro reads each .md as a steering rule | Antigravity reads brain/ directory |

Kiro is **section-filtered** (respects `config.sections` order).
Antigravity is a **full mirror** (copies everything).

---

## Workspace Root Scaffold

The workspace root (`AI-Workspace/`) contains planned future directories.
They are intentionally empty — not noise.

```
AI-Workspace/
├── package/       ← Current implementation
├── rules/         ← Future: standalone AI rules library
├── prompts/       ← Future: reusable prompt library
├── reviews/       ← Future: saved review outputs
├── snippets/      ← Future: code snippet library
├── templates/     ← Future: project starter templates
├── workspace/     ← Future: per-framework workspace configs
├── docs/          ← Future: documentation site content
├── json/          ← Future: JSON schemas, OpenAPI specs, mock data
├── config/        ← Future: global cross-package configuration
├── scripts/       ← Future: utility automation scripts
├── skills/        ← Future: AI skill definitions
├── examples/      ← Future: usage examples
└── installers/    ← Future: cross-platform installers (Linux/Mac)
```

---

## Security Model

All generator scripts are build-time only. No user input. No network calls.

| Risk | Surface | Mitigation |
|---|---|---|
| Path traversal | `rmSync`, `copyFileSync` | All paths derived from `config.distRoot` or `config.brainRoot` — never from user input |
| Shell injection | `execSync` in build-release | Commands are hardcoded strings — no interpolation |
| Secret exposure | None | No credentials, tokens, or env vars used |
