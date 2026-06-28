# Changelog

All notable changes to this project will be documented here.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
Versioning: [Semantic Versioning](https://semver.org/spec/v2.0.0.html)

---

## [1.0.0] — 2024-01-01

### Added

- 23 brain files across 5 sections: `core`, `frontend`, `json`, `review`, `thinking`
- Build pipeline with 8 generators: brain, manifest, kiro, antigravity, copilot, installers, readme, clean
- Shared utilities: `config.cjs`, `utils.cjs` (walk, read, write, copyDir, getBrainFiles)
- 3 AI targets: Kiro (`~/.kiro/steering/`), Antigravity (`~/.agents/brain/`), GitHub Copilot
- Windows install scripts: `install.bat`, `install-kiro.bat`, `install-antigravity.bat`, `sync.bat`, `update.bat`, `backup.bat`
- 14 build output validation tests
- VS Code integration: `settings.json`, `extensions.json`, `tasks.json`
- GitHub Actions CI workflow: build + test on push/PR
- Node.js version pinning via `.nvmrc` and `engines` field
- Full documentation: `README.md`, `ARCHITECTURE.md`, `CONTRIBUTING.md`, `ROADMAP.md`
- `PROJECT_KNOWLEDGE.md` — technical reference for contributors and AI agents
- Error handling in all generator scripts with `process.exit(1)` on failure
- Gitflow branching: `main`, `develop`, `feature/*`, `bugfix/*`, `release/*`, `hotfix/*`

### Fixed

- `build-kiro.cjs`: replaced hardcoded folder list with `config.sections`
- `build-release.cjs`: added missing `npm run copilot` step
- `build-copilot.cjs`: fixed raw string path, improved section headers
- `build-clean.cjs`: replaced `path.resolve("dist")` with `config.distRoot`
- `sync.bat`: added `%~dp0` prefix to `call` statements
- Removed ghost files from git: `cd`, `tree`, `node`, `npm`, `ai-workspace@1.0.0`
- Removed dead code: `build-brain-old.cjs`
