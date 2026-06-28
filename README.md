# AI Workspace

A build pipeline that assembles Markdown-based behavioral guidelines into installable steering packages for AI coding assistants.

Write your AI instructions once in `brain/` — the pipeline distributes them automatically to every AI assistant you use.

---

## Supported AI Assistants

| Assistant | How it receives the instructions |
|---|---|
| **Kiro** | `~/.kiro/steering/` |
| **Antigravity** | `~/.agents/brain/` |
| **GitHub Copilot** (VS Code) | `.github/copilot-instructions.md` + global VS Code settings |
| **Cursor** | `.github/copilot-instructions.md` in the open workspace |
| **WindSurf** | `.github/copilot-instructions.md` in the open workspace |

---

## Method 1 — One Double-Click Install (Recommended)

Clone, then double-click one file. Everything else is automatic.

### Windows

```bat
git clone https://github.com/shireff/ai-workspace.git
cd ai-workspace
install\setup.bat
```

Or double-click `install\setup.bat` from File Explorer.

### Linux / macOS

```bash
git clone https://github.com/shireff/ai-workspace.git
cd ai-workspace
bash install/setup.sh
```

The setup script:
1. Checks Node.js is installed
2. Runs `npm run all` (full build)
3. Auto-detects Kiro, Antigravity, VS Code, Cursor, WindSurf
4. Creates a timestamped backup of existing configurations
5. Installs brain files to every detected tool
6. Injects Copilot instructions into VS Code global settings (applies to **all** your projects)
7. Saves a log to `install/logs/`

---

## Method 2 — Manual Step by Step

### Requirements

- [Node.js](https://nodejs.org) ≥ 18
- [Git](https://git-scm.com)

### Step 1 — Clone

```bash
git clone https://github.com/shireff/ai-workspace.git
cd ai-workspace
```

### Step 2 — Build

```bash
npm run all
```

Generates `dist/` and writes `.github/copilot-instructions.md`.

### Step 3 — Install per assistant

#### Kiro

```bat
install\install-kiro.bat          # Windows
bash install/install-kiro.sh      # Linux / macOS
```

Copies `brain/` → `~/.kiro/steering/`

#### Antigravity

```bat
install\install-antigravity.bat         # Windows
bash install/install-antigravity.sh     # Linux / macOS
```

Copies `brain/` → `~/.agents/brain/`

#### GitHub Copilot — VS Code / Cursor / WindSurf

**Option A (automatic — applies to ALL your projects):**

```bash
node install/inject-vscode-settings.js
```

Writes the brain path into your VS Code **global** `settings.json`. Every project you open will use the brain guidelines.

**Option B (workspace only — applies to this folder):**

The file `.github/copilot-instructions.md` is already in the repo. Open this folder in VS Code and Copilot reads it automatically.

**To verify it is working:**
1. Open VS Code in any project
2. Press `Ctrl+Shift+P` → **Reload Window**
3. Open Copilot Chat (`Ctrl+Shift+I`)
4. Ask: `What is your identity and primary stack?`

Expected: *React 19, Next.js 15, TypeScript, TanStack Query, Zustand, React Hook Form, Zod, Tailwind CSS*

---

## Updating

```bat
install\update.bat        # Windows
bash install/update.sh    # Linux / macOS
```

Runs `git pull` then reinstalls to all detected tools.

---

## Build Scripts

| Command | Description |
|---|---|
| `npm run all` | Full build — clean + all packages |
| `npm run clean` | Remove `dist/` |
| `npm run brain` | Merge brain files → `dist/brain.md` |
| `npm run manifest` | Generate `dist/manifest.json` |
| `npm run kiro` | Build Kiro package → `dist/kiro/` |
| `npm run antigravity` | Build Antigravity → `dist/antigravity/` |
| `npm run copilot` | Build Copilot → `.github/` + `dist/copilot/` |
| `npm run installers` | Copy install scripts → `dist/install/` |
| `npm run release` | Full build with step-by-step logging |
| `npm test` | Validate build output (31 tests) |
| `npm run inject-vscode` | Inject Copilot instructions into VS Code global settings |

---

## Repository Structure

```
├── brain/              ← Source of truth (26 Markdown guidelines)
│   ├── core/           ← identity, mission, quality, workflow
│   ├── frontend/       ← React, Next.js, TypeScript, Zod, TanStack Query...
│   ├── backend/        ← Server Actions, API design, environment variables
│   ├── json/           ← JSON, OpenAPI, schemas
│   ├── review/         ← architecture, refactoring, code review
│   └── thinking/       ← planning, reasoning, ponytail
│
├── generators/         ← Build pipeline (Node.js CJS)
│   ├── config.cjs      ← paths + section list
│   ├── utils.cjs       ← walk, read, write, copyDir, getBrainFiles
│   └── build-*.cjs     ← one script per output target
│
├── install/            ← Deployment scripts
│   ├── setup.bat       ← ONE-CLICK — Windows
│   ├── setup.sh        ← ONE-CLICK — Linux / macOS
│   └── inject-vscode-settings.js  ← global VS Code injection
│
├── rules/              ← Standalone rule files (React, TS, Next.js, Security...)
├── prompts/            ← Prompt templates for AI code generation
├── snippets/           ← Reusable TypeScript/React snippets
├── templates/          ← Production-ready starter files
├── workspace/          ← Config references (tsconfig, eslint, next.config...)
├── scripts/            ← Developer automation scripts
├── skills/             ← AI skill guides (Refactor, Debug, Plan)
├── reviews/            ← Code review templates
│
├── tests/              ← Build validation (31 tests)
├── .github/            ← copilot-instructions.md + CI workflow
└── dist/               ← Generated output (gitignored)
```

---

## Adding Brain Content

```bash
# Add a file to an existing section
echo "# My Rule" > brain/frontend/my-rule.md
npm run all

# Add a new section
# 1. Create files in brain/testing/
# 2. Add "testing" to sections[] in generators/config.cjs
# 3. npm run all
```

---

## Further Reading

- [ARCHITECTURE.md](ARCHITECTURE.md) — System diagrams and data flow
- [CONTRIBUTING.md](CONTRIBUTING.md) — How to contribute
- [CHANGELOG.md](CHANGELOG.md) — Version history
- [PROJECT_KNOWLEDGE.md](PROJECT_KNOWLEDGE.md) — Deep technical reference
