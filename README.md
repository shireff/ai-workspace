# AI Workspace

A build pipeline that assembles Markdown-based behavioral guidelines into installable steering packages for AI coding assistants.

Write your AI instructions once in `brain/` — the pipeline distributes them to every AI assistant you use.

---

## What It Does

```
brain/  ←  single source of truth (26 Markdown files)
  ↓
npm run all
  ↓
dist/kiro/          →  Kiro AI
dist/antigravity/   →  Antigravity AI
dist/copilot/       →  GitHub Copilot
.github/            →  GitHub Copilot (auto-discovered by VS Code)
```

---

## Requirements

- [Node.js](https://nodejs.org) version 18 or higher
- [Git](https://git-scm.com)
- Windows, Linux, or macOS

---

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/shireff/ai-workspace.git
cd ai-workspace
```

### 2. Build all packages

```bash
npm run all
```

### 3. Install to your AI assistants

**Windows:**
```bat
install\install.bat
```

**Linux / macOS:**
```bash
bash install/install.sh
```

The installer auto-detects which AI assistants are installed on your machine and copies the brain files to the correct locations.

### 4. Verify

```bash
npm test
```

---

## Installation Details

### Kiro AI

The installer copies `brain/` to `~/.kiro/steering/`.

Kiro reads every `.md` file in that folder as a steering rule — applied automatically to every session.

**Manual install:**
```bat
install\install-kiro.bat      # Windows
bash install/install-kiro.sh  # Linux / macOS
```

**What gets installed:**
```
~/.kiro/steering/
├── core/         ← identity, mission, quality, workflow
├── frontend/     ← React, Next.js, TypeScript, Zod, TanStack Query...
├── backend/      ← Server Actions, API design, environment variables
├── json/         ← JSON, OpenAPI, schemas
├── review/       ← architecture, refactoring, code review
└── thinking/     ← planning, reasoning, ponytail
```

### Antigravity AI

The installer copies `brain/` to `~/.agents/brain/`.

**Manual install:**
```bat
install\install-antigravity.bat      # Windows
bash install/install-antigravity.sh  # Linux / macOS
```

### GitHub Copilot in VS Code

No manual install needed. After running `npm run all`, the file
`.github/copilot-instructions.md` is automatically written inside this repository.

VS Code reads it automatically when you open this folder.

**To verify it is active:**
1. Open VS Code in this folder
2. Open Copilot Chat (`Ctrl+Shift+I`)
3. Ask: `What is your identity and primary stack?`
4. Copilot should answer: React 19, Next.js 15, TypeScript, TanStack Query, Zustand, React Hook Form, Zod, Tailwind CSS

If it does not, press `Ctrl+Shift+P` → **Reload Window** and try again.

---

## Build Scripts

| Command | Description |
|---|---|
| `npm run all` | Full build — clean + all packages |
| `npm run clean` | Remove `dist/` |
| `npm run brain` | Merge brain files → `dist/brain.md` |
| `npm run manifest` | Generate `dist/manifest.json` |
| `npm run kiro` | Build Kiro package → `dist/kiro/` |
| `npm run antigravity` | Build Antigravity package → `dist/antigravity/` |
| `npm run copilot` | Build Copilot package → `.github/` + `dist/copilot/` |
| `npm run installers` | Copy install scripts → `dist/install/` |
| `npm run readme` | Generate `dist/README.md` |
| `npm run release` | Same as `all` with step-by-step logging |
| `npm test` | Validate build output integrity (31 tests) |

---

## Updating

To pull the latest brain files and reinstall:

**Windows:**
```bat
install\update.bat
```

**Linux / macOS:**
```bash
bash install/update.sh
```

This runs `git pull` then reinstalls to all detected targets.

---

## Adding Brain Content

### Add a file to an existing section

```bash
# Example: add CSS Modules guidance
echo "# CSS Modules\n\nAlways use..." > brain/frontend/css-modules.md
npm run all
```

### Add a new section

1. Create the folder and at least one file:
   ```
   brain/testing/vitest.md
   ```

2. Register it in `generators/config.cjs`:
   ```js
   const sections = [
     "core", "frontend", "backend",
     "json", "review", "thinking",
     "testing",   // ← add here
   ];
   ```

3. Build:
   ```bash
   npm run all
   npm test
   ```

All packages update automatically — Kiro, Antigravity, and Copilot.

---

## Adding a New AI Target

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide.

---

## Folder Structure

```
├── brain/          ← Source of truth (Markdown guidelines)
│   ├── core/
│   ├── frontend/
│   ├── backend/
│   ├── json/
│   ├── review/
│   └── thinking/
├── generators/     ← Build pipeline (Node.js)
│   ├── config.cjs  ← Paths + section list
│   ├── utils.cjs   ← walk, read, write, copyDir, getBrainFiles
│   └── build-*.cjs ← One script per output target
├── install/        ← Deployment scripts (Windows .bat + Linux/Mac .sh)
├── tests/          ← Build output validation (31 tests)
├── .github/        ← Generated: copilot-instructions.md (auto-updated by build)
└── dist/           ← Generated output (gitignored — rebuilt by npm run all)
```

---

## Git Branching

```
main      ← stable releases (tagged)
develop   ← integration branch
feature/* ← new brain content or features
```

---

## Further Reading

- [ARCHITECTURE.md](../ARCHITECTURE.md) — System diagrams and data flow
- [CONTRIBUTING.md](CONTRIBUTING.md) — How to contribute
- [ROADMAP.md](../ROADMAP.md) — Future plans
- [PROJECT_KNOWLEDGE.md](../PROJECT_KNOWLEDGE.md) — Deep technical reference
