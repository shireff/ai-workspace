# AI Workspace

A build pipeline that assembles Markdown-based behavioral guidelines into installable steering packages for AI coding assistants.

---

## What it does

You write AI instructions once in `brain/`.
The build pipeline distributes them to every AI assistant you use.

```
brain/  ←  single source of truth
  ↓
npm run all
  ↓
dist/kiro/          →  Kiro AI
dist/antigravity/   →  Antigravity AI
dist/copilot/       →  GitHub Copilot
```

---

## Requirements

- Node.js ≥ 18.0.0

---

## Quick Start

```bash
# 1. Build all packages
npm run all

# 2. Install to your AI assistants (Windows)
install\install.bat

# 3. Verify the build
npm test
```

---

## Build Scripts

| Command | Description |
|---|---|
| `npm run all` | Full build — clean + all packages |
| `npm run clean` | Remove `dist/` |
| `npm run brain` | Merge all brain files → `dist/brain.md` |
| `npm run manifest` | Generate `dist/manifest.json` |
| `npm run kiro` | Build Kiro package → `dist/kiro/` |
| `npm run antigravity` | Build Antigravity package → `dist/antigravity/` |
| `npm run copilot` | Build Copilot package → `dist/copilot/` |
| `npm run installers` | Copy install scripts → `dist/install/` |
| `npm run readme` | Generate `dist/README.md` |
| `npm run release` | Same as `all` with step-by-step logging |
| `npm test` | Validate build output integrity |

---

## Install Scripts (Windows)

Located in `install/`:

| Script | Description |
|---|---|
| `install.bat` | Smart installer — auto-detects Kiro + Antigravity, runs backup first |
| `install-kiro.bat` | Install to `~/.kiro/steering/` |
| `install-antigravity.bat` | Install to `~/.agents/brain/` |
| `sync.bat` | Run both installers |
| `update.bat` | `git pull` then sync |
| `backup.bat` | Backup existing installations before overwriting |

---

## Adding a Brain Section

1. Create a folder under `brain/`:
   ```
   brain/testing/
   ```

2. Add `.md` files:
   ```
   brain/testing/vitest.md
   brain/testing/testing-library.md
   ```

3. Register the section in `generators/config.cjs`:
   ```js
   const sections = [
     "core", "frontend", "backend",
     "json", "review", "thinking",
     "testing",  // ← add here
   ];
   ```

4. Build:
   ```bash
   npm run all
   ```

All packages update automatically.

---

## Adding a New AI Target

1. Create `generators/build-{target}.cjs` using the pattern from `build-kiro.cjs`.
2. Add the script to `package.json`:
   ```json
   "mytarget": "node generators/build-mytarget.cjs"
   ```
3. Add it to the `commands` array in `build-release.cjs`.
4. Add it to the `all` script in `package.json`.
5. Create `install/install-{target}.bat`.

---

## Folder Structure

```
package/
├── brain/          ← Source of truth (Markdown guidelines)
│   ├── core/
│   ├── frontend/
│   ├── backend/    ← Future section
│   ├── json/
│   ├── review/
│   └── thinking/
├── generators/     ← Build pipeline (Node.js CJS)
│   ├── config.cjs  ← Central paths + section list
│   ├── utils.cjs   ← Shared: walk, read, write, copyDir, getBrainFiles
│   └── build-*.cjs ← One script per output target
├── install/        ← Windows deployment scripts
├── tests/          ← Build output validation
└── dist/           ← Generated output (gitignored)
```

---

## Git Branching

This project uses [Gitflow](https://nvie.com/posts/a-successful-git-branching-model/):

| Branch | Purpose |
|---|---|
| `main` | Stable releases only (tagged) |
| `develop` | Integration branch |
| `feature/*` | New brain content or generator features |
| `bugfix/*` | Bug fixes |
| `release/*` | Release preparation |
| `hotfix/*` | Urgent fixes on top of main |

---

## Further Reading

- [PROJECT_KNOWLEDGE.md](../PROJECT_KNOWLEDGE.md) — Deep technical reference for contributors and AI agents
- [ARCHITECTURE.md](../ARCHITECTURE.md) — System diagrams and data flow
- [CONTRIBUTING.md](../CONTRIBUTING.md) — How to contribute
- [ROADMAP.md](../ROADMAP.md) — Future plans
