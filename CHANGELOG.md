# Changelog

All notable changes to this project will be documented here.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
Versioning: [Semantic Versioning](https://semver.org/spec/v2.0.0.html)

---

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
