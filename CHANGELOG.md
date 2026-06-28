# Changelog

All notable changes to this project will be documented here.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
Versioning: [Semantic Versioning](https://semver.org/spec/v2.0.0.html)

---

## [2.0.0] — 2026-06-28

### Changed (Breaking)

- **Repo structure migrated to root** — the repo is now `AI-Workspace/` itself, not the nested `package/` subfolder
- Anyone cloning `git clone https://github.com/shireff/ai-workspace.git` gets the full workspace: brain + build pipeline + rules + prompts + snippets + templates + skills + scripts + reviews
- `npm run all` and `npm test` now run from the repo root (no `cd package/` needed)
- `install/setup.bat` and `install/setup.sh` run from the repo root

### Added

- `rules/` — 14 rule files (React, TypeScript, Next.js, Accessibility, Security, Performance, API, Architecture, JSON, Review, Testing, Debugging, Ponytail, Global)
- `prompts/` — 8 prompt templates (Component, Hook, Page, Server Action, Code Review, Performance Review, Security Review, Schema Generation)
- `snippets/` — 7 reusable code snippets (useDisclosure, useDebounce, Result, assert, fetcher, QueryClient, pagination)
- `templates/` — 6 production-ready starter files (Component, Form, Hook, API, Page, Layout)
- `workspace/` — 5 config references (tsconfig, next.config, eslint, dependencies, feature structure)
- `scripts/` — 2 developer scripts (new-feature, check-types)
- `skills/` — 3 AI skill guides (Refactor, Debug, Plan)
- `reviews/` — 5 review templates (React, TypeScript, Architecture, Performance, Security)
- `ARCHITECTURE.md`, `CONTRIBUTING.md`, `PROJECT_KNOWLEDGE.md`, `ROADMAP.md`

---

## [1.3.1] — 2026-06-28

### Fixed

- CI workflow: create GitHub Release on tag push (not only on branch push)

---

## [1.3.0] — 2026-06-28

### Added

- `install/inject-vscode-settings.js` — injects Copilot instructions into VS Code **global** settings (applies to all projects, not just this repo)
- `npm run inject-vscode` — manual trigger for the injection script
- `setup.bat` and `setup.sh` call inject script automatically

---

## [1.2.1] — 2026-06-28

### Fixed

- `.vscode/settings.json`: added `reviewSelection.instructions` and `testGeneration.instructions`

---

## [1.2.0] — 2026-06-28

### Added

- `install/setup.bat` — one-click Windows installer (auto-detects all AI tools)
- `install/setup.sh` — one-click Linux/macOS installer
- `.github/copilot-instructions.md` tracked in git — VS Code discovers it automatically on clone
- `.vscode/settings.json` tracked in git and shared with all users

---

## [1.1.0] — 2026-06-28

### Added

- `brain/backend/` — 3 files: server-actions, api-design, environment
- 31 tests: 17 unit (`utils.test.cjs`) + 14 integration (`build.test.cjs`)
- GitHub Actions CI with automated release tagging
- Linux/Mac install shell scripts
- `.editorconfig`, `.gitattributes`, `.nvmrc`, `LICENSE`

### Fixed

- `build-kiro.cjs`: reads `config.sections` instead of hardcoded list
- `build-release.cjs`: added missing `copilot` step + error handling
- `sync.bat`: added `%~dp0` to `call` statements
- All generators: `try/catch` + `process.exit(1)` on failure

### Removed

- `build-brain-old.cjs` — dead code
- Ghost files: `cd`, `tree`, `node`, `npm`, `ai-workspace@1.0.0`

---

## [1.0.0] — 2024-01-01

### Added

- 23 brain files across 5 sections: `core`, `frontend`, `json`, `review`, `thinking`
- Build pipeline: 8 generators using shared `config.cjs` + `utils.cjs`
- 3 AI targets: Kiro, Antigravity, GitHub Copilot
- Windows install scripts
- Gitflow branching: `main`, `develop`, `feature/*`

## [1.2.0] — 2026-06-28

### Added

- `install/setup.bat` — one-click Windows installer: auto-detects Kiro, Antigravity, VS Code, Cursor, WindSurf and installs to all
- `install/setup.sh` — one-click Linux/macOS installer with identical detection logic
- `.github/copilot-instructions.md` — tracked in git, VS Code/Cursor/WindSurf discover it on clone without any manual step
- `.vscode/settings.json` — tracked in git, Copilot instructions applied to code generation, review, and test generation
- `.vscode/extensions.json` and `.vscode/tasks.json` — shared with all users via git
- `config.workspaceRoot` — generator writes copilot instructions to both `package/.github/` and workspace root `.github/`

### Fixed

- `build-copilot.cjs` now writes to 3 locations: `dist/`, `package/.github/`, and workspace root `.github/`
- `.vscode/` removed from `.gitignore` so VS Code settings are shared on clone
- `github.copilot.chat.reviewSelection.instructions` and `testGeneration.instructions` added alongside `codeGeneration.instructions`

---

## [1.1.0] — 2026-06-28

### Added

- 3 backend brain files: `server-actions.md`, `api-design.md`, `environment.md`
- `tests/utils.test.cjs` — 17 unit tests for `utils.cjs`
- `tests/build.test.cjs` — 14 integration tests (total: 31 tests)
- `.github/workflows/build.yml` — CI with automated release tagging on push to main
- Linux/Mac install shell scripts: `install-kiro.sh`, `install-antigravity.sh`, `sync.sh`, `backup.sh`, `update.sh`, `install.sh`
- `.editorconfig`, `.gitattributes`, `.nvmrc`, `LICENSE`

### Fixed

- `build-kiro.cjs`: hardcoded folder list replaced with `config.sections`
- `build-release.cjs`: added missing `copilot` step + per-step error handling
- `build-copilot.cjs`: fixed raw string path + `section/filename` headers
- `build-clean.cjs`: uses `config.distRoot` instead of `path.resolve("dist")`
- `sync.bat`: added `%~dp0` prefix to `call` statements
- All generators: `try/catch` + `process.exit(1)` on failure

### Removed

- `build-brain-old.cjs` — dead code
- Ghost files from git: `cd`, `tree`, `node`, `npm`, `ai-workspace@1.0.0`

---

## [1.0.0] — 2024-01-01

### Added

- 23 brain files across 5 sections: `core`, `frontend`, `json`, `review`, `thinking`
- Build pipeline with 8 generators using shared `config.cjs` + `utils.cjs`
- 3 AI targets: Kiro, Antigravity, GitHub Copilot
- Windows install scripts
- Gitflow branching: `main`, `develop`, `feature/*`
