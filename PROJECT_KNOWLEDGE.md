# Project Knowledge

> Reference document for contributors and AI agents.
> Read this before making any changes.
> Last updated: v2.0.0

---

## What Is This Project?

AI Workspace is a **build pipeline** that assembles Markdown-based behavioral guidelines into installable steering packages for AI coding assistants.

You write instructions once in `brain/`. The pipeline distributes them automatically to every AI assistant you use.

```
brain/  (single source of truth)
    ↓
npm run all
    ↓
dist/kiro/          →  Kiro AI          (~/.kiro/steering/)
dist/antigravity/   →  Antigravity AI   (~/.agents/brain/)
dist/copilot/       →  GitHub Copilot   (.github/copilot-instructions.md)
```

---

## Repository Structure

```
ai-workspace/
│
├── brain/                    Source of truth — 26 Markdown guidelines
│   ├── core/                 identity, mission, quality, workflow
│   ├── frontend/             React, Next.js, TypeScript, Zod, TanStack Query...
│   ├── backend/              Server Actions, API design, environment variables
│   ├── json/                 JSON, OpenAPI, schemas
│   ├── review/               architecture, refactoring, code review
│   └── thinking/             planning, reasoning, ponytail
│
├── generators/               Build pipeline (Node.js CJS)
│   ├── config.cjs            Central config: paths + sections[]
│   ├── utils.cjs             Shared: walk, read, write, copyDir, getBrainFiles
│   ├── build-clean.cjs       Delete dist/
│   ├── build-brain.cjs       Merge all brain files → dist/brain.md
│   ├── build-manifest.cjs    Index of brain files → dist/manifest.json
│   ├── build-kiro.cjs        Copy by section → dist/kiro/
│   ├── build-antigravity.cjs Full mirror → dist/antigravity/
│   ├── build-copilot.cjs     Merge → .github/ + dist/copilot/
│   ├── build-installers.cjs  Copy install scripts → dist/install/
│   ├── build-readme.cjs      Dynamic README → dist/README.md
│   └── build-release.cjs     Run all steps in order with error handling
│
├── install/                  Deployment scripts
│   ├── setup.bat             ONE-CLICK installer — Windows
│   ├── setup.sh              ONE-CLICK installer — Linux / macOS
│   ├── install-kiro.bat/sh   Install to Kiro only
│   ├── install-antigravity.bat/sh  Install to Antigravity only
│   ├── inject-vscode-settings.js   Inject Copilot instructions globally
│   ├── inject-cody-settings.js     Inject brain into Cody AI
│   ├── remove-vscode-injections.js Remove all injected settings
│   ├── sync.bat/sh           Run both installers
│   ├── update.bat/sh         git pull then sync
│   └── backup.bat/sh         Timestamped backup before overwriting
│
├── tests/
│   ├── utils.test.cjs        17 unit tests for utils.cjs
│   └── build.test.cjs        14 integration tests for dist/ output
│
├── rules/                    Standalone AI rule files
├── prompts/                  Prompt templates for code generation
├── snippets/                 Reusable TypeScript / React snippets
├── templates/                Production-ready starter files
├── workspace/                Config references (tsconfig, eslint, next.config)
├── scripts/                  Developer automation guides
├── skills/                   AI skill guides (Refactor, Debug, Plan)
├── reviews/                  Code review templates
│
├── .github/
│   ├── copilot-instructions.md   Auto-generated — VS Code reads this
│   └── workflows/build.yml       CI: build + test + release on push
│
├── .vscode/
│   ├── settings.json         Copilot instructions path, formatter, excludes
│   ├── extensions.json       Recommended extensions
│   └── tasks.json            Build All, Test, Clean, Release tasks
│
├── dist/                     Generated output — gitignored, never commit
├── package.json              npm scripts + Node engine requirement
├── .nvmrc                    Node 18
├── .editorconfig             Consistent formatting
├── .gitattributes            LF for .sh, CRLF for .bat
└── CHANGELOG.md              Version history
```

---

## Build Pipeline Order

```
npm run all
│
├── clean        →  delete dist/
├── brain        →  getBrainFiles() → merge → dist/brain.md
├── manifest     →  getBrainFiles() → index → dist/manifest.json
├── kiro         →  copyDir per section → dist/kiro/
├── antigravity  →  copyDir full mirror → dist/antigravity/
├── copilot      →  merge → .github/copilot-instructions.md + dist/copilot/
├── installers   →  copy install scripts → dist/install/
└── readme       →  dynamic README from manifest → dist/README.md
```

---

## Generator Rules

Every generator must:

- Import `config.cjs` for all paths — never hardcode `"dist"` or section names
- Import `utils.cjs` for all file operations — never use `fs` directly
- Wrap logic in `try/catch` with `process.exit(1)` on failure
- Print output path and file count on success

---

## utils.cjs API

```js
ensureDir(dir)                    // mkdirSync recursive
walk(dir)                         // returns [] if dir missing
read(file)                        // readFileSync utf8
write(file, content)              // ensureDir + writeFileSync
copyDir(src, dest)                // walk(src) → copyFileSync each file
getBrainFiles(root, sections)     // sections-ordered, alpha-sorted file list
```

---

## How to Add a Brain Section

```bash
# 1. Create the folder and files
mkdir brain/testing
echo "# Vitest" > brain/testing/vitest.md

# 2. Register in generators/config.cjs
const sections = ["core", "frontend", "backend", "json", "review", "thinking", "testing"];

# 3. Build and verify
npm run all
npm test
```

All packages update automatically — Kiro, Antigravity, Copilot.

---

## How to Add a New AI Target

1. Create `generators/build-{target}.cjs` — use `config.cjs` + `utils.cjs`
2. Add to `package.json` scripts: `"mytarget": "node generators/build-mytarget.cjs"`
3. Add `"npm run mytarget"` to `build-release.cjs` commands array
4. Add to the `all` script in `package.json`
5. Create `install/install-{target}.bat` and `install/install-{target}.sh`
6. Add both files to the `installers` array in `build-installers.cjs`
7. Add assertions in `tests/build.test.cjs`

---

## npm Scripts

| Command | Description |
|---|---|
| `npm run all` | Full build |
| `npm run clean` | Delete dist/ |
| `npm run brain` | Build brain.md |
| `npm run manifest` | Build manifest.json |
| `npm run kiro` | Build Kiro package |
| `npm run antigravity` | Build Antigravity package |
| `npm run copilot` | Build Copilot package |
| `npm run installers` | Copy install scripts |
| `npm run release` | Full build with logging |
| `npm test` | Run 31 tests |
| `npm run inject-vscode` | Inject Copilot instructions globally |
| `npm run inject-cody` | Inject brain into Cody AI |
| `npm run inject-all` | Inject both |

---

## Tests

```
npm run all   # build first
npm test      # 31 tests total

Coverage:
  utils.cjs unit tests    17  (ensureDir, walk, read/write, copyDir, getBrainFiles)
  dist/ integration       14  (brain.md, manifest.json, kiro/, antigravity/, copilot/)
```

---

## CI / CD

`.github/workflows/build.yml` triggers on:
- Push to `main` or `develop`
- Push of any `v*` tag
- Pull requests to `main`

Steps:
1. Checkout + Node 18 setup
2. `npm run all`
3. `npm test`
4. Verify `dist/brain.md` is non-empty
5. Verify manifest entry count
6. Upload `dist/` as artifact (7 days)
7. Create GitHub Release on tag push (requires `contents: write` permission)

---

## Git Branching

```
main      →  stable releases only (tagged)
develop   →  integration branch
feature/* →  new brain content or features
bugfix/*  →  bug fixes
```

---

## Rules for AI Agents

Before any change:

1. Read this file.
2. Read `generators/config.cjs` to understand paths.
3. Read `generators/utils.cjs` before any file operation.
4. Every generator uses `config` + `utils` — no exceptions.
5. Never modify `brain/` without running `npm run all && npm test` after.
6. Never add `dist/` to git.
7. Never commit ghost files (empty files with no extension at repo root).
