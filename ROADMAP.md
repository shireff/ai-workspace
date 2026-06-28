# Roadmap

---

## v1.0.0 — Current ✅

- 23 brain files across 5 sections (core, frontend, json, review, thinking)
- 3 AI targets: Kiro, Antigravity, GitHub Copilot
- Windows `.bat` installers with backup + logging
- Build pipeline with error handling and 14 automated tests
- VS Code integration (settings, tasks, extensions)
- Full documentation (README, ARCHITECTURE, CONTRIBUTING, PROJECT_KNOWLEDGE)

---

## v1.1 — Content Expansion

- `brain/backend/` section: Server Actions, REST API design, environment variables
- `brain/testing/` section: Vitest, Testing Library, MSW
- Populate `templates/` with real starter code (component, form, hook, api, page, layout)
- Improve `dist/README.md` with file hashing for incremental build awareness

---

## v1.2 — Cross-Platform & Tooling

- Linux/Mac shell script installers (`install-kiro.sh`, `install-antigravity.sh`)
- `.editorconfig` for consistent formatting
- Prettier config for generator scripts
- GitHub Actions CI: build + test on every push to `develop` and `main`
- `CHANGELOG.md` with automated generation from git log

---

## v2.0 — Extension System

- `package/antigravity/` overrides: Antigravity-specific rule extensions
- `package/shared/` fragments: reusable content across packages
- Plugin architecture: custom brain packs loaded alongside core brain
- Per-target config: different section ordering or content per AI assistant

---

## v2.x — Distribution

- Publish as `@shireff/ai-workspace` on npm
- `npx ai-workspace install-kiro` — install without cloning
- Community brain packs: share and consume domain-specific instruction sets
- Web UI for browsing and composing brain content
- AI Extensions: domain packs for Mobile, DevOps, Data Engineering, Security
